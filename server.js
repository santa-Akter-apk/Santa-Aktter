const express = require("express");
const helmet = require("helmet");
const crypto = require("crypto");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

// Demo guidance sessions are held in memory. A server restart clears them.
// This dashboard does not connect to, authenticate with, or control WhatsApp.
const sessions = new Map();

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"]
    }
  }
}));
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

function cleanExpired() {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    if (session.expiresAt <= now) sessions.delete(id);
  }
}
setInterval(cleanExpired, 60 * 1000).unref();

function publicSession(session) {
  const now = Date.now();
  const expired = session.expiresAt <= now;
  return {
    id: session.id,
    status: expired ? "expired" : session.status,
    createdAt: new Date(session.createdAt).toISOString(),
    expiresAt: new Date(session.expiresAt).toISOString(),
    remainingMs: Math.max(0, session.expiresAt - now),
    qrStatus: "not_generated",
    note: "This is a Santa Akter guidance session, not a verified WhatsApp connection."
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Santa Akter WhatsApp Linking Guide" });
});

app.post("/api/sessions", (_req, res) => {
  cleanExpired();
  const id = crypto.randomBytes(18).toString("hex");
  const now = Date.now();
  const session = {
    id,
    status: "pending",
    createdAt: now,
    expiresAt: now + SESSION_TTL_MS
  };
  sessions.set(id, session);
  res.status(201).json(publicSession(session));
});

app.get("/api/sessions/:id", (req, res) => {
  const session = sessions.get(req.params.id);
  if (!session) return res.status(404).json({ error: "Session not found or expired." });
  if (session.expiresAt <= Date.now()) {
    sessions.delete(req.params.id);
    return res.status(410).json({ error: "Session expired." });
  }
  res.json(publicSession(session));
});

// Manual acknowledgement only. It does NOT verify or link a WhatsApp device.
app.post("/api/sessions/:id/acknowledge", (req, res) => {
  const session = sessions.get(req.params.id);
  if (!session) return res.status(404).json({ error: "Session not found or expired." });
  if (session.expiresAt <= Date.now()) {
    sessions.delete(req.params.id);
    return res.status(410).json({ error: "Session expired." });
  }
  session.status = "user_acknowledged";
  res.json({
    ...publicSession(session),
    status: "user_acknowledged",
    note: "User acknowledged the guide. WhatsApp linking has not been verified."
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Santa Akter guide running on port ${PORT}`);
});
