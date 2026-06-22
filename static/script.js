/* ══════════════════════════════════════════════
   SafeShield AI – Main JavaScript
   ══════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// Navbar scroll effect + hamburger
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    });
  }
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      hamburger.classList.toggle("open");
    });
  }

  // Mark active nav link
  const currentPath = window.location.pathname;
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPath) link.classList.add("active");
  });

  // Scroll-reveal
  initReveal();
  // Counter animation
  initCounters();
  // Particle hero
  initParticles();
});

// ─────────────────────────────────────────────
// Scroll Reveal
// ─────────────────────────────────────────────
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 80);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────
// Counter Animation
// ─────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "1";
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ─────────────────────────────────────────────
// Hero Particles
// ─────────────────────────────────────────────
function initParticles() {
  const container = document.querySelector(".hero-particles");
  if (!container) return;
  const sizes = [40, 60, 80, 50, 70, 90, 45];
  for (let i = 0; i < 8; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const s = sizes[i % sizes.length];
    p.style.cssText = `
      width:${s}px; height:${s}px;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation-delay:${Math.random()*6}s;
      animation-duration:${6+Math.random()*6}s;
    `;
    container.appendChild(p);
  }
}


// ─────────────────────────────────────────────
// Toast Notifications
// ─────────────────────────────────────────────
function showToast(message, type = "info", duration = 3500) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.style.cssText = `
      position:fixed; bottom:1.5rem; right:1.5rem; z-index:9999;
      display:flex; flex-direction:column; gap:0.6rem;
    `;
    document.body.appendChild(container);
  }
  const colors = {
    info: "#6c63ff", success: "#2ed573", warning: "#ffa502", error: "#ff4757"
  };
  const icons = { info: "ℹ️", success: "✅", warning: "⚠️", error: "❌" };
  const toast = document.createElement("div");
  toast.style.cssText = `
    padding:0.8rem 1.2rem; background:rgba(13,13,26,0.95);
    border:1px solid ${colors[type]}44; border-left:3px solid ${colors[type]};
    border-radius:8px; color:#f0f0ff; font-size:0.88rem;
    backdrop-filter:blur(20px); max-width:320px;
    animation:fadeInUp 0.3s ease; box-shadow:0 4px 20px rgba(0,0,0,0.4);
    display:flex; align-items:center; gap:0.6rem;
  `;
  toast.innerHTML = `<span>${icons[type]}</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─────────────────────────────────────────────
// API call helper
// ─────────────────────────────────────────────
async function apiCall(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${response.status}`);
  }
  return response.json();
}

// ─────────────────────────────────────────────
// Risk level helpers
// ─────────────────────────────────────────────
function getRiskEmoji(level) {
  return { HIGH: "🔴", MEDIUM: "🟡", LOW: "🟢" }[level] || "⚪";
}
function getRiskColor(level) {
  return { HIGH: "#ff4757", MEDIUM: "#ffa502", LOW: "#2ed573" }[level] || "#6c63ff";
}

// ─────────────────────────────────────────────
// Render Risk Result (shared by analyzer & arrest)
// ─────────────────────────────────────────────
function renderRiskBadge(level, score) {
  return `<div class="d-flex align-center gap-2 flex-wrap mt-2 mb-2">
    <span class="risk-badge risk-${level}">${getRiskEmoji(level)} ${level} RISK</span>
  </div>
  <div class="confidence-bar-wrap">
    <div class="confidence-bar-label">
      <span>Confidence Score</span><span>${score}%</span>
    </div>
    <div class="confidence-bar">
      <div class="confidence-fill fill-${level}" style="width:0%" id="conf-fill"></div>
    </div>
  </div>`;
}

function animateConfidenceBar(level, score) {
  setTimeout(() => {
    const fill = document.getElementById("conf-fill");
    if (fill) fill.style.width = score + "%";
  }, 100);
}

function renderList(title, items, icon = "→") {
  if (!items || !items.length) return "";
  return `<div class="result-section">
    <div class="result-section-title">${title}</div>
    <ul class="result-list">${items.map(i => `<li>${i}</li>`).join("")}</ul>
  </div>`;
}


// ─────────────────────────────────────────────
// Scam Analyzer Page
// ─────────────────────────────────────────────
function initAnalyzerPage() {
  const form = document.getElementById("analyzer-form");
  const resultPanel = document.getElementById("result-panel");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = document.getElementById("scam-message").value.trim();
    if (!message) { showToast("Please enter a message to analyze", "warning"); return; }

    resultPanel.innerHTML = `<div class="loading-state">
      <div class="spinner"></div>
      <p style="color:var(--text-muted)">Analyzing with AI...</p>
    </div>`;

    try {
      const data = await apiCall("/api/analyze-scam", { message });
      const isScam = data.risk_level === "HIGH" || data.risk_level === "MEDIUM";
      resultPanel.innerHTML = `
        <div class="animate-scaleIn">
          <div class="d-flex align-center gap-2 mb-2" style="flex-wrap:wrap">
            <span style="font-size:1.1rem;font-weight:700">${data.scam_type || "Analysis Complete"}</span>
          </div>
          ${renderRiskBadge(data.risk_level, data.confidence_score)}
          ${data.summary ? `<p style="color:var(--text-secondary);font-size:0.92rem;margin:1rem 0">${data.summary}</p>` : ""}
          ${renderList("⚠️ Why It's Suspicious", data.reasons)}
          ${renderList("🛡️ Safety Tips", data.safety_tips)}
          <div class="mt-3">
            <button class="btn btn-outline btn-sm" onclick="downloadReport('scam_analyzer', ${JSON.stringify(data).replace(/"/g, '&quot;')}, ${JSON.stringify(message).replace(/"/g, '&quot;')})">
              📄 Download Report
            </button>
          </div>
        </div>`;
      animateConfidenceBar(data.risk_level, data.confidence_score);
      if (data.risk_level === "HIGH") showToast("🚨 HIGH RISK scam detected!", "error");
      else if (data.risk_level === "MEDIUM") showToast("⚠️ Suspicious content detected", "warning");
      else showToast("✅ Message appears safe", "success");
    } catch (err) {
      resultPanel.innerHTML = `<div class="alert-banner alert-danger">❌ Analysis failed: ${err.message}</div>`;
      showToast("Analysis failed. Check your connection.", "error");
    }
  });

  // Sample messages
  document.querySelectorAll(".sample-msg").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("scam-message").value = btn.dataset.msg;
    });
  });
}

// ─────────────────────────────────────────────
// Arrest Detector Page
// ─────────────────────────────────────────────
function initArrestPage() {
  const form = document.getElementById("arrest-form");
  const resultPanel = document.getElementById("arrest-result");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const description = document.getElementById("arrest-description").value.trim();
    if (!description) { showToast("Please describe the situation", "warning"); return; }

    resultPanel.innerHTML = `<div class="loading-state"><div class="spinner"></div><p style="color:var(--text-muted)">Analyzing...</p></div>`;

    try {
      const data = await apiCall("/api/detect-arrest", { description });
      const verdict = data.is_digital_arrest_scam;
      resultPanel.innerHTML = `
        <div class="animate-scaleIn">
          <div class="alert-banner ${verdict ? "alert-danger" : "alert-success"}" style="font-size:1rem;font-weight:700;margin-bottom:1rem">
            ${verdict ? "🚨 THIS IS A DIGITAL ARREST SCAM!" : "✅ No Strong Scam Indicators Found"}
          </div>
          ${renderRiskBadge(verdict ? "HIGH" : "LOW", data.confidence_score)}
          ${data.summary ? `<p style="color:var(--text-secondary);font-size:0.92rem;margin:1rem 0">${data.summary}</p>` : ""}
          ${verdict ? renderList("🚩 Scam Indicators", data.scam_indicators) : ""}
          ${renderList("🚨 Emergency Instructions", data.emergency_instructions)}
          ${renderList("📋 How to Report", data.reporting_steps)}
          ${renderList("📌 Important Facts", data.important_facts)}
          <div class="alert-banner alert-info mt-2" style="font-weight:600">
            📞 Cyber Crime Helpline: <strong>1930</strong> &nbsp;|&nbsp; cybercrime.gov.in
          </div>
          <div class="mt-3">
            <button class="btn btn-outline btn-sm" onclick="downloadReport('arrest_detector', ${JSON.stringify(data).replace(/"/g, '&quot;')}, ${JSON.stringify(description).replace(/"/g, '&quot;')})">
              📄 Download Report
            </button>
          </div>
        </div>`;
      animateConfidenceBar(verdict ? "HIGH" : "LOW", data.confidence_score);
      if (verdict) showToast("🚨 Digital Arrest Scam Detected! Do NOT comply.", "error", 5000);
    } catch (err) {
      resultPanel.innerHTML = `<div class="alert-banner alert-danger">❌ Error: ${err.message}</div>`;
    }
  });
}

// ─────────────────────────────────────────────
// Counterfeit Checker Page
// ─────────────────────────────────────────────
function initCounterfeitPage() {
  const form = document.getElementById("counterfeit-form");
  const resultPanel = document.getElementById("counterfeit-result");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      product_name: document.getElementById("product-name").value.trim(),
      brand: document.getElementById("brand").value.trim(),
      price: document.getElementById("price").value.trim(),
      seller_info: document.getElementById("seller-info").value.trim()
    };
    if (!payload.product_name) { showToast("Please enter a product name", "warning"); return; }

    resultPanel.innerHTML = `<div class="loading-state"><div class="spinner"></div><p style="color:var(--text-muted)">Checking product...</p></div>`;

    try {
      const data = await apiCall("/api/check-counterfeit", payload);
      const authScore = data.authenticity_score || 50;
      const genuineScore = 100 - authScore;
      resultPanel.innerHTML = `
        <div class="animate-scaleIn">
          ${renderRiskBadge(data.risk_level, authScore)}
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:-0.5rem;margin-bottom:1rem">
            Counterfeit risk score — lower is safer
          </p>
          ${data.summary ? `<p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:1rem">${data.summary}</p>` : ""}
          ${renderList("⚠️ Risk Factors", data.risk_factors)}
          ${renderList("✅ Authenticity Suggestions", data.authenticity_suggestions)}
          ${renderList("🔍 Verification Steps", data.verification_steps)}
          <div class="mt-3">
            <button class="btn btn-outline btn-sm" onclick="downloadReport('counterfeit', ${JSON.stringify(data).replace(/"/g, '&quot;')}, '${(payload.product_name + ' ' + payload.brand).replace(/'/g, "\\'")}')">
              📄 Download Report
            </button>
          </div>
        </div>`;
      animateConfidenceBar(data.risk_level, authScore);
      if (data.risk_level === "HIGH") showToast("⚠️ High counterfeit risk detected!", "error");
      else if (data.risk_level === "MEDIUM") showToast("⚠️ Moderate risk. Verify before buying.", "warning");
      else showToast("✅ Product appears legitimate", "success");
    } catch (err) {
      resultPanel.innerHTML = `<div class="alert-banner alert-danger">❌ Error: ${err.message}</div>`;
    }
  });
}


// ─────────────────────────────────────────────
// Chatbot Page
// ─────────────────────────────────────────────
function initChatbotPage() {
  const form = document.getElementById("chat-form");
  const messagesDiv = document.getElementById("chat-messages");
  const input = document.getElementById("chat-input");
  if (!form) return;

  // Initial greeting
  appendAIMessage("👋 Hi! I'm SafeShield AI, your cyber-safety assistant. Ask me about phishing, OTP fraud, digital arrests, UPI scams, or how to report cybercrime in India!", "General Safety", []);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = input.value.trim();
    if (!msg) return;
    appendUserMessage(msg);
    input.value = "";
    input.style.height = "50px";

    // Typing indicator
    const typingId = "typing-" + Date.now();
    messagesDiv.innerHTML += `<div id="${typingId}" class="chat-msg ai animate-fadeIn">
      <div class="chat-avatar ai">🛡️</div>
      <div class="chat-bubble"><span class="typing-dots">●●●</span></div>
    </div>`;
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    try {
      const data = await apiCall("/api/chatbot", { message: msg });
      document.getElementById(typingId)?.remove();
      appendAIMessage(data.answer, data.topic, data.quick_tips || []);
    } catch (err) {
      document.getElementById(typingId)?.remove();
      appendAIMessage("Sorry, I'm having trouble connecting. Please try again.", "Error", []);
    }
  });

  // Auto-resize textarea
  if (input) {
    input.addEventListener("input", () => {
      input.style.height = "50px";
      input.style.height = Math.min(input.scrollHeight, 120) + "px";
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.dispatchEvent(new Event("submit")); }
    });
  }

  // Quick chips
  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      if (input) {
        input.value = chip.dataset.msg || chip.textContent.replace(/^[^\w]+/, "").trim();
        form.dispatchEvent(new Event("submit"));
      }
    });
  });
}

function appendUserMessage(msg) {
  const messagesDiv = document.getElementById("chat-messages");
  if (!messagesDiv) return;
  messagesDiv.innerHTML += `<div class="chat-msg user animate-fadeInUp">
    <div class="chat-avatar user-av">👤</div>
    <div class="chat-bubble">${escapeHtml(msg)}</div>
  </div>`;
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function appendAIMessage(answer, topic, tips) {
  const messagesDiv = document.getElementById("chat-messages");
  if (!messagesDiv) return;
  const tipsHtml = tips.length ? `<ul class="chat-tips mt-1">${tips.map(t => `<li>${t}</li>`).join("")}</ul>` : "";
  messagesDiv.innerHTML += `<div class="chat-msg ai animate-fadeInUp">
    <div class="chat-avatar ai">🛡️</div>
    <div>
      <div class="chat-bubble">${escapeHtml(answer)}${tipsHtml}</div>
      ${topic ? `<span class="chat-topic-badge">${topic}</span>` : ""}
    </div>
  </div>`;
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>");
}

// ─────────────────────────────────────────────
// Dashboard Page
// ─────────────────────────────────────────────
async function initDashboard() {
  const container = document.getElementById("dashboard-container");
  if (!container) return;

  try {
    const data = await fetch("/api/dashboard-stats").then(r => r.json());

    // Update stat cards
    setEl("total-scans", data.total_scans);
    setEl("high-alerts", data.high_risk_alerts);
    setEl("medium-risk", data.medium_risk);
    setEl("accuracy-rate", data.accuracy_rate + "%");

    // Pie chart – Fraud categories
    renderPieChart("fraud-pie", data.fraud_categories);
    // Bar chart – Scan types
    renderBarChart("scan-bar", data.scan_breakdown, data.fraud_categories);
    // Recent scans table
    renderRecentTable(data.recent_scans);

  } catch (err) {
    showToast("Could not load dashboard data", "error");
    // Render with demo data
    renderPieChart("fraud-pie", {"OTP Fraud":42,"UPI Scam":35,"Fake Police Call":28,"Loan Scam":19,"KYC Scam":24,"WhatsApp Scam":16});
    renderBarChart("scan-bar", {}, {"OTP Fraud":42,"UPI Scam":35,"Fake Police Call":28,"Loan Scam":19,"KYC Scam":24,"WhatsApp Scam":16});
  }
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderPieChart(canvasId, data) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  const labels = Object.keys(data);
  const values = Object.values(data);
  const colors = ["#6c63ff","#00d4aa","#ff6584","#ffa502","#ff4757","#a8a8ff"];
  new Chart(canvas, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors, borderColor: "rgba(0,0,0,0.2)", borderWidth: 2 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: "right", labels: { color: "#a8a8c8", font: { size: 11 }, padding: 12 } }
      },
      cutout: "65%"
    }
  });
}

function renderBarChart(canvasId, scanTypes, fraudData) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !window.Chart) return;
  const labels = Object.keys(fraudData);
  const values = Object.values(fraudData);
  new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Cases Detected",
        data: values,
        backgroundColor: "rgba(108,99,255,0.6)",
        borderColor: "#6c63ff",
        borderWidth: 1,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { color: "#a8a8c8" }, grid: { color: "rgba(255,255,255,0.05)" } },
        x: { ticks: { color: "#a8a8c8", maxRotation: 30 }, grid: { display: false } }
      }
    }
  });
}

function renderRecentTable(scans) {
  const tbody = document.getElementById("recent-tbody");
  if (!tbody) return;
  if (!scans || !scans.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:2rem">No recent scans</td></tr>`;
    return;
  }
  tbody.innerHTML = scans.map(s => `
    <tr>
      <td>${formatScanType(s.scan_type)}</td>
      <td><span class="risk-badge risk-${s.risk_level}" style="font-size:0.75rem;padding:0.2rem 0.6rem">${s.risk_level}</span></td>
      <td>${s.confidence_score || "–"}%</td>
      <td>${formatDate(s.created_at)}</td>
    </tr>`).join("");
}

function formatScanType(t) {
  const map = { scam_analyzer: "Scam Analyzer", arrest_detector: "Arrest Detector", counterfeit: "Counterfeit Check" };
  return map[t] || t;
}
function formatDate(d) {
  if (!d) return "–";
  try { return new Date(d).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }); }
  catch { return d; }
}


// ─────────────────────────────────────────────
// Download Report
// ─────────────────────────────────────────────
async function downloadReport(scanType, result, inputText) {
  showToast("Generating PDF report...", "info");
  try {
    const response = await fetch("/api/generate-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scan_type: scanType, result, input_text: inputText })
    });
    if (!response.ok) throw new Error("Failed");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SafeShield_Report_${Date.now()}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("✅ Report downloaded!", "success");
  } catch (err) {
    showToast("Could not generate report. Is reportlab installed?", "error");
  }
}

// ─────────────────────────────────────────────
// Page Router – auto-init based on body data attr
// ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "analyzer") initAnalyzerPage();
  if (page === "arrest") initArrestPage();
  if (page === "counterfeit") initCounterfeitPage();
  if (page === "chatbot") initChatbotPage();
  if (page === "dashboard") initDashboard();
});
