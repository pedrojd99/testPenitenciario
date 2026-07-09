// /api/tribunal — IIAPP simulador de entrevista personal con streaming SSE.
// Diferenciador del producto IIPP frente a editoriales clásicas.

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

let PROMPT_TEMPLATE = null;
let TEMARIO_BY_MODULE = null;

// Rate limit best-effort en memoria del módulo (imperfecto en serverless: cada
// instancia tiene su Map). Solo corta abuso casual automatizado.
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

function authOk(req) {
  const expected = process.env.APP_TOKEN;
  if (!expected) return { ok: false, status: 503, error: "service_disabled" };
  const got = req.headers["x-app-token"];
  if (got !== expected) return { ok: false, status: 401, error: "unauthorized" };
  return { ok: true };
}

function jsonError(res, status, error) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ error }));
}

function loadPrompt() {
  if (PROMPT_TEMPLATE) return PROMPT_TEMPLATE;
  const file = path.join(process.cwd(), "prompts", "tribunal-v1.md");
  const raw = fs.readFileSync(file, "utf-8");
  const block = raw.match(/```\r?\n([\s\S]*?)```/);
  if (!block) throw new Error("prompts/tribunal-v1.md sin bloque ``` ```");
  PROMPT_TEMPLATE = block[1].trim();
  return PROMPT_TEMPLATE;
}

function loadTemario() {
  if (TEMARIO_BY_MODULE) return TEMARIO_BY_MODULE;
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

function stripHtml(html) {
  return html
    .replace(/<\/?(?:h[1-6]|p|li|ul|ol|strong|em|table|tr|td|th)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const BLOCKS = ["motivacion", "experiencia", "hipoteticos", "gestion_conflictos"];

function rotateBlock(turnCount) {
  return BLOCKS[Math.floor(turnCount / 4) % BLOCKS.length];
}

// Divide el system en bloque estable (cacheable) y dinámico. La conversación
// se pasa como mensajes reales del API, no dentro del system.
function buildSystem(template, vars) {
  const dynMatch = template.match(/<context cache="false">[\s\S]*?<\/context>/);
  let stableTemplate = dynMatch ? template.replace(dynMatch[0], "") : template;

  // El bloque ESTADO (alias/bloque/turno) varía por turno: lo movemos a dinámico.
  const estado = `=== ESTADO ===\nAlias: ${vars.alias}\nBloque actual: ${vars.focusBlock}\nTurnos previos: ${vars.turnCount}`;
  stableTemplate = stableTemplate.replace(/=== ESTADO ===[\s\S]*?Turnos previos:\s*\{turn_count\}/, "").replace(/\n{3,}/g, "\n\n");

  const stable = stableTemplate
    .split("{retrieved_chunks}").join(vars.retrieved)
    .split("{learner_alias}").join("el opositor");

  const dynamic = `${estado}\n\n=== CONVERSACIÓN ===\n(ver mensajes de la conversación)`;

  return [
    { type: "text", text: stable, cache_control: { type: "ephemeral" } },
    { type: "text", text: dynamic },
  ];
}

export default async function handler(req, res) {
  if (req.method !== "POST") return jsonError(res, 405, "method_not_allowed");

  const auth = authOk(req);
  if (!auth.ok) return jsonError(res, auth.status, auth.error);
  if (rateLimited(req)) return jsonError(res, 429, "rate_limited");

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return jsonError(res, 503, "anthropic_not_configured");

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  if (!body || typeof body.mode !== "string") return jsonError(res, 400, "missing_mode");

  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-40)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));

  const turnCount = messages.filter((m) => m.role === "assistant").length;
  if (turnCount > 15) return jsonError(res, 400, "interview_closed");

  const alias = typeof body.alias === "string" ? body.alias.replace(/\s+/g, " ").trim().slice(0, 40) : "el opositor";
  const focusBlock = BLOCKS.includes(body.focus_block) ? body.focus_block : rotateBlock(turnCount);

  let systemBlocks;
  try {
    const temario = loadTemario();
    const retrieved = stripHtml(temario[3] || temario[1] || "").slice(0, 6000);
    systemBlocks = buildSystem(loadPrompt(), {
      alias: alias || "el opositor",
      retrieved,
      focusBlock,
      turnCount: String(turnCount),
    });
  } catch (e) {
    console.error("[tribunal] prompt_assembly_failed:", e);
    return jsonError(res, 500, "prompt_assembly_failed");
  }

  const lastUser = messages[messages.length - 1];
  const history =
    lastUser?.role === "user" ? messages.slice(0, -1) : messages;
  const userContent =
    lastUser?.role === "user"
      ? lastUser.content
      : "(El opositor está listo. Lance la primera pregunta del bloque inicial: motivación.)";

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
  const model = process.env.TRIBUNAL_MODEL || "claude-sonnet-4-6";

  try {
    const stream = await client.messages.stream({
      model,
      max_tokens: 400,
      temperature: 0.5,
      system: systemBlocks,
      messages: [...history, { role: "user", content: userContent }],
    });
    for await (const chunk of stream) {
      if (chunk.type === "content_block_delta" && chunk.delta?.type === "text_delta") {
        send("token", chunk.delta.text);
      }
    }
    send("done", { closed: turnCount >= 14, turnCount: turnCount + 1 });
    if (turnCount >= 14) send("closed", { reason: "max_turns_reached" });
    res.end();
  } catch (e) {
    console.error("[tribunal] stream_error:", e);
    send("error", { error: "internal_error" });
    res.end();
  }
}

export const config = { api: { responseLimit: false } };
