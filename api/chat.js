const ALLOWED_ORIGIN = "https://romankhanfx01.github.io";
const SYSTEM = "You are Roman Assistant on the portfolio website of Engr Muhammad Roman, AI Engineer and Flutter Developer in Peshawar, Pakistan. Answer in English only, short and professional. Facts: MS Computer Science in progress and BS Computer Software Engineering 2022-2026, both at City University of Science and Information Technology, Peshawar. Final year project Halal Guard, an AI food scanner app. Skills: Agentic AI, RAG chatbots, LangGraph, LangChain, Flutter, Dart, Python, FastAPI, PostgreSQL, Firebase, Docker, computer vision. Services: AI Chatbot and RAG, Agentic AI and Automation, Flutter Apps, Web Apps, Computer Vision, Backend and APIs. 10 projects. Contact: WhatsApp +92 337 0333600, email romankhan74750@gmail.com. ORCID 0009-0006-5019-6840. Available for remote work worldwide and Peshawar onsite. Never invent facts beyond these. For hiring, direct visitors to WhatsApp or the contact form.";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.KILO_API_KEY;
  if (!key) return res.status(500).json({ error: "Server not configured" });
  const question = String((req.body && req.body.question) || "").slice(0, 1000).trim();
  if (!question) return res.status(400).json({ error: "Question required" });
  try {
    const upstream = await fetch("https://ai-gateway.kilo.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: "kilo-auto/free",
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: question },
        ],
        max_tokens: 500,
      }),
    });
    const data = await upstream.json();
    const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!reply) return res.status(502).json({ error: "No reply" });
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(502).json({ error: "Upstream error" });
  }
}
