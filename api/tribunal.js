// /api/tribunal — IIAPP simulador de entrevista personal con streaming SSE.
// Diferenciador del producto IIPP frente a editoriales clásicas.

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

let PROMPT_TEMPLATE = null;
let TEMARIO_BY_MODULE = null;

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
  const re = /^(\d+):\s*`([\s\S]*?)`,?\s*$/gm;
  let m;
  while ((m = re.exec(src)) !== null) out[Number(m[1])] = m[2].trim();
  TEMARIO_BY_MODULE = out;
  return out;
}

function stripHtml(html) {
  return html
    .replace(/<\/?(?:h[1-6]|p|li|ul|ol|strong|em|table|tr|td|th)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function fillPrompt(template, vars) {
  let out = template;
  for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(v);
  return out;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.end(JSON.stringify({ error: "method_not_allowed" }));
    return;
  }
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.statusCode = 503;
    res.end(JSON.stringify({ error: "anthropic_not_configured" }));
    return;
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  if (!body || typeof body.mode !== "string") {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: "missing_mode" }));
    return;
  }
  const messages = Array.isArray(body.messages) ? body.messages.slice(-40) : [];
  const focusBlock = body.focus_block || rotateBlock(messages);
  const turnCount = messages.filter((m) => m.role === "assistant").length;

  // Para hipotéticos cargamos casos del módulo 3 si existe, o tema 1
  const temario = loadTemario();
  const retrieved = stripHtml(temario[3] || temario[1] || "").slice(0, 6000);

  const template = loadPrompt();
  const systemPrompt = fillPrompt(template, {
    learner_alias: body.alias || "el opositor",
    retrieved_chunks: retrieved,
    recent_messages:
      messages.length > 0
        ? messages.map((m) => `${m.role}: ${m.content}`).join("\n")
        : "(inicio)",
    turn_count: String(turnCount),
    focus_block: focusBlock,
  });

  const lastUser = messages[messages.length - 1];
  const userContent =
    lastUser?.role === "user"
      ? lastUser.content
      : "(El opositor está listo. Lance la primera pregunta del bloque inicial: motivación.)";

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  const send = (event, data) => {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  const client = new Anthropic({ apiKey });
  const model = process.env.TRIBUNAL_MODEL || "claude-sonnet-4-6";

  try {
    const stream = await client.messages.stream({
      model,
      max_tokens: 400,
      temperature: 0.5,
      system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: userContent }],
    });
    let acc = "";
    for await (const chunk of stream) {
      if (chunk.type === "content_block_delta" && chunk.delta?.type === "text_delta") {
        acc += chunk.delta.text;
        send("token", chunk.delta.text);
      }
    }
    send("done", { closed: turnCount >= 14, turnCount: turnCount + 1 });
    if (turnCount >= 14) send("closed", { reason: "max_turns_reached" });
    res.end();
  } catch (e) {
    send("error", { error: String(e?.message || e) });
    res.end();
  }
}

const BLOCKS = ["motivacion", "experiencia", "hipoteticos", "gestion_conflictos"];
function rotateBlock(messages) {
  const turnCount = messages.filter((m) => m.role === "assistant").length;
  return BLOCKS[Math.floor(turnCount / 4) % BLOCKS.length];
}

export const config = { api: { responseLimit: false } };
