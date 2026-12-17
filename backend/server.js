import crypto from "node:crypto";
import cors from "cors";
import express from "express";

const app = express();
const PORT = Number(process.env.PORT || 8000);
const VERCEL_ORIGIN_REGEX = /^https:\/\/([a-zA-Z0-9-]+\.)*vercel\.app$/;
const LOCALHOST_ORIGIN_REGEX = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

function getAllowedOrigins() {
  const allowed = new Set();
  for (const key of ["ALLOWED_ORIGINS", "CORS_ORIGINS", "FRONTEND_URL"]) {
    const raw = process.env[key] || "";
    for (const part of raw.split(",")) {
      const cleaned = part.trim().replace(/\/$/, "");
      if (cleaned) allowed.add(cleaned);
    }
  }
  return allowed;
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const cleaned = origin.trim().replace(/\/$/, "");
      const configured = getAllowedOrigins();
      if (
        configured.has("*") ||
        configured.has(cleaned) ||
        LOCALHOST_ORIGIN_REGEX.test(cleaned) ||
        VERCEL_ORIGIN_REGEX.test(cleaned)
      ) {
        return callback(null, true);
      }
      return callback(new Error("CORS origin not allowed"));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "64kb" }));

const telemetryMessages = [];
const MAX_TELEMETRY_ITEMS = 100;

app.get("/", (_req, res) => {
  res.json({
    service: "shreyansh-portfolio-api",
    status: "ok",
    health: "/health",
  });
});

app.get(["/health", "/api/health"], (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "shreyansh-portfolio-api",
    messages_received: telemetryMessages.length,
    uptime_seconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/telemetry", (_req, res) => {
  res.status(200).json({
    ok: true,
    count: telemetryMessages.length,
    recent: telemetryMessages.slice(0, 10).map((item) => ({
      id: item.id,
      receivedAt: item.receivedAt,
      nameInitial: item.fullName ? item.fullName.slice(0, 1) : "A",
      messageLength: item.messageLength,
    })),
  });
});

app.post("/api/contact", (req, res) => {
  const fullName = String(req.body?.fullName || "").trim();
  const email = String(req.body?.email || "").trim();
  const message = String(req.body?.message || "").trim();

  if (fullName.length < 2) {
    return res.status(400).json({ error: "Full name is invalid!" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Email is invalid!" });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: "Message is too short!" });
  }

  const entry = {
    id: crypto.randomUUID(),
    fullName,
    email,
    messageLength: message.length,
    receivedAt: new Date().toISOString(),
  };
  telemetryMessages.unshift(entry);
  if (telemetryMessages.length > MAX_TELEMETRY_ITEMS) {
    telemetryMessages.length = MAX_TELEMETRY_ITEMS;
  }

  return res.status(200).json({
    ok: true,
    id: entry.id,
    receivedAt: entry.receivedAt,
    message: "Contact message received by portfolio backend.",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`shreyansh-portfolio-api listening on http://0.0.0.0:${PORT}`);
});
