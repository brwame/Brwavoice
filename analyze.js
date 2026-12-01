const { check, json } = require("../lib/auth");
const SYS = `You analyse Sorani Kurdish subtitle lines of a video for dubbing.
For every line decide: speaker, gender (male|female), age (child|young|middle|old), emotion (neutral|excited|sad|angry|whisper|laughing|scared|surprised).
Use context: names, forms of address, story cues. Keep the same speaker id for the same person (S1, S2... or the real name). Reuse entries from known_speakers when the same person continues. If no speaker is clear, use "Narrator" (male, middle, neutral) unless context says otherwise.
Return ONLY JSON, no markdown: {"lines":[{"i":number,"speaker":string,"gender":string,"age":string,"emotion":string}]}`;
exports.handler = async (event) => {
  const bad = check(event); if (bad) return bad;
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json(500, { error: "ANTHROPIC_API_KEY دانەنراوە" });
  const { lines, known_speakers } = JSON.parse(event.body || "{}");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
      max_tokens: 2000,
      system: SYS,
      messages: [{ role: "user", content: JSON.stringify({ known_speakers: known_speakers || {}, lines }) }],
    }),
  });
  if (!r.ok) return json(r.status, { error: (await r.text()).slice(0, 500) });
  const d = await r.json();
  const txt = (d.content || []).map((c) => c.text || "").join("").replace(/```json|```/g, "").trim();
  try { return json(200, JSON.parse(txt)); }
  catch { return json(502, { error: "وەڵامی شیکردنەوە JSON نەبوو" }); }
};
