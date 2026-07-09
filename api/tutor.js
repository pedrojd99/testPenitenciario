// /api/tutor — IIAPP serverless function (Vercel/Node) con streaming SSE.
// Reutiliza prompts/tutor-system-v1.md y retrieval por módulo del temario.
//
// Mismo patrón que correos-app/api/tutor.js pero con:
//   - Articulado consolidado del BOE (data/temario_full.js)
//   - Citas exigidas con formato "LOGP art. X" / "RP art. Y" / "CE art. Z"

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

let PROMPT_TEMPLATE = null;
let TEMARIO_BY_MODULE = null;
let TEMARIO_OUTLINE = null;
let QUESTIONS_BY_ID = null;

// Rate limit best-effort en memoria del módulo. En serverless cada instancia
// tiene su propio Map, así que no es un límite duro: solo corta el abuso casual
// automatizado. Para un límite real usar Vercel Firewall o @upstash/ratelimit.
const RL_WINDOW_MS = 10 * 60 * 1000;
const RL_MAX = 20;
const rlHits = new Map();

function clientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.length) return xff.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function rateLimited(req) {
  const ip = clientIp(req);
  const now = Date.now();
  const hits = (rlHits.get(ip) || []).filter((t) => now - t < RL_WINDOW_MS);
  hits.push(now);
  rlHits.set(ip, hits);
  return hits.length > RL_MAX;
}

// Barrera trivial contra abuso automatizado: la PWA envía X-App-Token.
// Si APP_TOKEN no está configurada, el endpoint queda desactivado (503).
function authOk(req) {
  const expected = process.env.APP_TOKEN;
  if (!expected) return { ok: false, status: 503, error: "service_disabled" };
  const got = req.headers["x-app-token"];
  if (got !== expected) return { ok: false, status: 401, error: "unauthorized" };
  return { ok: true };
}

function clip(v, n) {
  return typeof v === "string" ? v.slice(0, n) : v;
}

function loadPrompt() {
  if (PROMPT_TEMPLATE) return PROMPT_TEMPLATE;
  const file = path.join(process.cwd(), "prompts", "tutor-system-v1.md");
  const raw = fs.readFileSync(file, "utf-8");
  const block = raw.match(/```\r?\n([\s\S]*?)```/);
  if (!block) throw new Error("prompts/tutor-system-v1.md sin bloque ``` ```");
  PROMPT_TEMPLATE = block[1].trim();
  return PROMPT_TEMPLATE;
}

function loadTemario() {
  if (TEMARIO_BY_MODULE) return TEMARIO_BY_MODULE;
  // Prefer temario_full (articulado consolidado) sobre temario_content
  const fullPath = path.join(process.cwd(), "data", "temario_full.js");
  const contentPath = path.join(process.cwd(), "data", "temario_content.js");
  const src = fs.existsSync(fullPath)
    ? fs.readFileSync(fullPath, "utf-8")
    : fs.readFileSync(contentPath, "utf-8");
  const out = {};
  // data/temario_full.js usa el formato  N: "texto con \n escapados"
  const re = /(\d+):\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    let text;
    try {
      text = JSON.parse(`"${m[2]}"`);
    } catch {
      continue;
    }
    out[Number(m[1])] = text.trim();
  }
  if (Object.keys(out).length === 0) {
    throw new Error("temario vacío: el parser no extrajo ningún tema");
  }
  TEMARIO_BY_MODULE = out;
  return out;
}

function loadOutline() {
  if (TEMARIO_OUTLINE) return TEMARIO_OUTLINE;
  const file = path.join(process.cwd(), "data", "temario.js");
  const src = fs.readFileSync(file, "utf-8");
  const modRe = /\{\s*number:\s*(\d+)\s*,\s*name:\s*'([^']+)'/g;
  const lines = [];
  let mm;
  while ((mm = modRe.exec(src)) !== null) {
    lines.push(`T${mm[1]}: ${mm[2]}`);
  }
  TEMARIO_OUTLINE = lines.join("\n");
  return TEMARIO_OUTLINE;
}

function loadQuestions() {
  if (QUESTIONS_BY_ID) return QUESTIONS_BY_ID;
  const file = path.join(process.cwd(), "data", "questions.js");
  const src = fs.readFileSync(file, "utf-8");
  // data/questions.js está pretty-printed: id, luego module/topic en líneas siguientes
  const re = /id:\s*'([^']+)',\s*module:\s*(\d+),\s*topic:\s*(\d+)/g;
  const out = {};
  let m;
  while ((m = re.exec(src)) !== null) {
    out[m[1]] = { id: m[1], module: Number(m[2]), topic: Number(m[3]) };
  }
  QUESTIONS_BY_ID = out;
  return out;
}

function retrieveChunks(userMsg, ctx) {
  const temario = loadTemario();
  const questions = loadQuestions();
  const moduleIds = new Set();

  if (ctx?.currentQuestionId && questions[ctx.currentQuestionId]) {
    moduleIds.add(questions[ctx.currentQuestionId].module);
  }
  if (moduleIds.size === 0 && userMsg) {
    const words = (userMsg.toLowerCase().match(/[a-záéíóúñ]{4,}/gi) ?? []).slice(0, 25);
    const scores = {};
    for (const [num, html] of Object.entries(temario)) {
      const text = html.toLowerCase();
      let score = 0;
      for (const w of words) if (text.includes(w)) score += 1;
      scores[num] = score;
    }
    Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .filter(([, s]) => s > 0)
      .forEach(([n]) => moduleIds.add(Number(n)));
  }
  if (moduleIds.size === 0) moduleIds.add(1);

  const chunks = [];
  for (const num of moduleIds) {
    if (temario[num]) chunks.push(`=== Tema ${num} ===\n${stripHtml(temario[num])}`);
  }
  return chunks.join("\n\n");
}

function stripHtml(html) {
  return html
    .replace(/<\/?(?:h[1-6]|p|li|ul|ol|strong|em|table|tr|td|th)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Divide el system en dos bloques para aprovechar el prompt caching:
//   stable  → idéntico entre llamadas (rol, temario, estilo, constraints) → se cachea
//   dynamic → estado del opositor y fragmentos recuperados → no se cachea
// La conversación se pasa como mensajes reales del API, no dentro del system.
function fillPrompt(template, ctx, retrievedChunks) {
  const stats = ctx?.moduleStats
    ? Object.entries(ctx.moduleStats).map(([k, v]) => `T${k} ${v}%`).join(" · ")
    : "(sin datos)";

  const dynMatch = template.match(/<context cache="false">[\s\S]*?<\/context>/);
  const dynTemplate = dynMatch ? dynMatch[0] : "";
  const stableTemplate = dynMatch ? template.replace(dynMatch[0], "").replace(/\n{3,}/g, "\n\n") : template;

  const stable = stableTemplate
    .split("{temario_outline}").join(loadOutline())
    .split("{learner_alias}").join("el opositor")
    .split("{retrieved_chunks}").join("los fragmentos indicados abajo");

  const dynamic = dynTemplate
    .split("{learner_alias}").join(ctx?.alias || "el opositor")
    .split("{learner_module_stats}").join(stats)
    .split("{current_topic_id}").join(ctx?.currentTopicId || "(libre)")
    .split("{current_question_id}").join(ctx?.currentQuestionId || "(ninguna)")
    .split("{retrieved_chunks}").join(retrievedChunks || "(sin fragmentos)")
    .split("{recent_messages}").join("(ver mensajes de la conversación)");

  return { stable, dynamic };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "method_not_allowed" }));
    return;
  }
  const auth = authOk(req);
  if (!auth.ok) {
    res.statusCode = auth.status;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: auth.error }));
    return;
  }
  if (rateLimited(req)) {
    res.statusCode = 429;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "rate_limited" }));
    return;
  }
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "anthropic_not_configured" }));
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "missing_messages" }));
    return;
  }
  const messages = body.messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (messages.length === 0) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "no_valid_messages" }));
    return;
  }
  if (messages[messages.length - 1].role !== "user") {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "last_message_must_be_user" }));
    return;
  }
  const rawCtx = body.context || {};
  // Truncar campos de contexto: van al system prompt (rol privilegiado), así
  // que se acotan para limitar inyección y tamaño.
  const ctx = {
    ...rawCtx,
    alias: clip(rawCtx.alias, 40),
    currentTopicId: clip(rawCtx.currentTopicId, 20),
    currentQuestionId: clip(rawCtx.currentQuestionId, 20),
  };
  const lastUserMsg = messages[messages.length - 1].content;
  const history = messages.slice(0, -1);

  let systemBlocks;
  try {
    const template = loadPrompt();
    const chunks = retrieveChunks(lastUserMsg, ctx);
    const { stable, dynamic } = fillPrompt(template, ctx, chunks);
    systemBlocks = [
      { type: "text", text: stable, cache_control: { type: "ephemeral" } },
      { type: "text", text: dynamic },
    ];
  } catch (e) {
    console.error("[tutor] prompt_assembly_failed:", e);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "prompt_assembly_failed" }));
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  const send = (event, data) => {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  const client = new Anthropic({ apiKey, maxRetries: 1, timeout: 25_000 });
  const model = process.env.TUTOR_MODEL || "claude-sonnet-4-6";

  try {
    const stream = await client.messages.stream({
      model,
      max_tokens: 600,
      temperature: 0.2,
      system: systemBlocks,
      messages: [...history, { role: "user", content: lastUserMsg }],
    });
    for await (const chunk of stream) {
      if (chunk.type === "content_block_delta" && chunk.delta?.type === "text_delta") {
        send("token", chunk.delta.text);
      }
    }
    const final = await stream.finalMessage();
    send("done", {
      usage: final?.usage
        ? {
            inputTokens: final.usage.input_tokens,
            outputTokens: final.usage.output_tokens,
            cacheReadTokens: final.usage.cache_read_input_tokens || 0,
          }
        : null,
    });
    res.end();
  } catch (e) {
    console.error("[tutor] stream_error:", e);
    send("error", { error: "internal_error" });
    res.end();
  }
}

export const config = { api: { responseLimit: false } };
