const { check, json } = require("../lib/auth");
exports.handler = async (event) => {
  const bad = check(event); if (bad) return bad;
  if (event.httpMethod !== "POST") return json(405, { error: "POST" });
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return json(500, { error: "ELEVENLABS_API_KEY دانەنراوە" });
  const { text, voice_id } = JSON.parse(event.body || "{}");
  if (!text || !voice_id) return json(400, { error: "text/voice_id" });
  const body = {
    text,
    model_id: process.env.ELEVENLABS_MODEL || "eleven_v3",
    voice_settings: { stability: 0.5 },
  };
  const lang = process.env.ELEVENLABS_LANG || "ckb";
  if (lang !== "none") body.language_code = lang;
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice_id)}?output_format=mp3_44100_96`,
    { method: "POST", headers: { "xi-api-key": key, "content-type": "application/json" }, body: JSON.stringify(body) }
  );
  if (!r.ok) return json(r.status, { error: (await r.text()).slice(0, 500) });
  const buf = Buffer.from(await r.arrayBuffer());
  return { statusCode: 200, headers: { "content-type": "audio/mpeg" }, body: buf.toString("base64"), isBase64Encoded: true };
};
