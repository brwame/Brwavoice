const { check, json } = require("../lib/auth");
exports.handler = async (event) => {
  const bad = check(event); if (bad) return bad;
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return json(500, { error: "ELEVENLABS_API_KEY دانەنراوە" });
  const r = await fetch("https://api.elevenlabs.io/v1/voices", { headers: { "xi-api-key": key } });
  if (!r.ok) return json(r.status, { error: (await r.text()).slice(0, 500) });
  const d = await r.json();
  return json(200, {
    voices: (d.voices || []).map((v) => ({
      id: v.voice_id, name: v.name,
      gender: (v.labels || {}).gender || "", age: (v.labels || {}).age || "",
    })),
  });
};
