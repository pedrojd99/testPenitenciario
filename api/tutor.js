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
  const re = /^(\d+):\s*`([\s\S]*?)`,?\s*$/gm;
  let m;
  while ((m = re.exec(src)) !== null) {
    out[Number(m[1])] = m[2].trim();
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
  const re =
    /\{id:'([^']+)',module:(\d+),topic:(\d+),text:'([^']+)',options:\[([^\]]+)\],correct:'([A-D])'/g;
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

function fillPrompt(template, ctx, retrievedChunks, recentMessages) {
  const stats = ctx?.moduleStats
    ? Object.entries(ctx.moduleStats).map(([k, v]) => `T${k} ${v}%`).join(" · ")
    : "(sin datos)";
  const subs = {
    "{temario_outline}": loadOutline(),
    "{learner_alias}": ctx?.alias || "el opositor",
    "{learner_module_stats}": stats,
    "{current_topic_id}": ctx?.currentTopicId || "(libre)",
    "{current_question_id}": ctx?.currentQuestionId || "(ninguna)",
    "{retrieved_chunks}": retrievedChunks || "(sin fragmentos)",
    "{recent_messages}":
      recentMessages?.length
        ? recentMessages.map((m) => `${m.role}: ${m.content}`).join("\n")
        : "(inicio)",
  };
  let out = template;
  for (const [k, v] of Object.entries(subs)) out = out.split(k).join(v);
  return out;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "method_not_allowed" }));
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
  if (messages[messages.length - 1].role !== "user") {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "last_message_must_be_user" }));
    return;
  }
  const ctx = body.context || {};
  const lastUserMsg = messages[messages.length - 1].content;
  const history = messages.slice(0, -1);

  let systemPrompt;
  try {
    const template = loadPrompt();
    const chunks = retrieveChunks(lastUserMsg, ctx);
    systemPrompt = fillPrompt(template, ctx, chunks, history);
  } catch (e) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "prompt_assembly_failed", detail: String(e.message || e) }));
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

  const client = new Anthropic({ apiKey });
  const model = process.env.TUTOR_MODEL || "claude-sonnet-4-6";

  try {
    const stream = await client.messages.stream({
      model,
      max_tokens: 600,
      temperature: 0.2,
      system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: lastUserMsg }],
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
    send("error", { error: String(e?.message || e) });
    res.end();
  }
}

export const config = { api: { responseLimit: false } };
