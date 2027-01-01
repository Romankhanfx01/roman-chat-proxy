const ALLOWED_ORIGIN = "https://romankhanfx01.github.io";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const text = String((req.body && req.body.text) || "").slice(0, 1200).trim();
  if (!text) return res.status(400).json({ error: "Text required" });
  try {
    const upstream = await fetch("https://freeapi.pro/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice: "Brian Multilingual", rate: -8, pitch: -10 }),
    });
    if (!upstream.ok) return res.status(502).json({ error: "TTS error" });
    const audio = Buffer.from(await upstream.arrayBuffer());
    if (!audio.length) return res.status(502).json({ error: "No audio" });
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(audio);
  } catch (e) {
    return res.status(502).json({ error: "TTS error" });
  }
};
