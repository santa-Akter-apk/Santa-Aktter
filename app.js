const $ = (id) => document.getElementById(id);
let activeSession = null;
let ticker = null;

function formatRemaining(ms) {
  if (ms <= 0) return "Expired";
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}ঘ ${m}মি ${s}সে`;
}

function renderSession(data) {
  activeSession = data;
  $("sessionStatus").textContent =
    data.status === "expired" ? "Expired" :
    data.status === "user_acknowledged" ? "Guide acknowledged" : "Pending";
  $("sessionStatus").className = data.status === "expired" ? "orange" : "green";
  $("countdown").textContent = formatRemaining(data.remainingMs);
  $("ackBtn").disabled = data.status !== "pending";
  $("sessionNote").textContent = data.status === "user_acknowledged"
    ? "আপনি নির্দেশনা পড়েছেন বলে নিশ্চিত করেছেন। WhatsApp সংযোগ যাচাই করা হয়নি।"
    : data.status === "expired"
      ? "এই Santa Akter Guide Session-এর মেয়াদ শেষ হয়েছে। নতুন Session শুরু করুন।"
      : "এটি Santa Akter-এর গাইড-সেশন; WhatsApp-এর প্রকৃত Linking Status নয়।";
}

async function refreshSession() {
  if (!activeSession?.id) return;
  try {
    const res = await fetch(`/api/sessions/${encodeURIComponent(activeSession.id)}`);
    if (!res.ok) {
      renderSession({ ...activeSession, status: "expired", remainingMs: 0 });
      clearInterval(ticker);
      return;
    }
    renderSession(await res.json());
  } catch {
    $("sessionNote").textContent = "সার্ভারের সঙ্গে যোগাযোগ করা যাচ্ছে না। পরে আবার চেষ্টা করুন।";
  }
}

$("startBtn").addEventListener("click", async () => {
  $("startBtn").disabled = true;
  try {
    const res = await fetch("/api/sessions", { method: "POST" });
    if (!res.ok) throw new Error("Session শুরু করা যায়নি");
    renderSession(await res.json());
    clearInterval(ticker);
    ticker = setInterval(refreshSession, 1000);
  } catch (err) {
    $("sessionNote").textContent = err.message;
  } finally {
    $("startBtn").disabled = false;
  }
});

$("ackBtn").addEventListener("click", async () => {
  if (!activeSession?.id) return;
  $("ackBtn").disabled = true;
  try {
    const res = await fetch(`/api/sessions/${encodeURIComponent(activeSession.id)}/acknowledge`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "আপডেট করা যায়নি");
    renderSession(data);
  } catch (err) {
    $("sessionNote").textContent = err.message;
  }
});
