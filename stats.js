// ===== Stats Cards =====
const totalEventsEl = document.getElementById("totalEvents");
const criticalEventsEl = document.getElementById("criticalEvents");
const warningEventsEl = document.getElementById("warningEvents");
const avgConfidenceEl = document.getElementById("avgConfidence");

function updateStats(events) {
  const total = events.length;
  const critical = events.filter(e => e.type === "critical").length;
  const warnings = events.filter(e => e.type === "warning").length;
  const avgConf = total ? Math.round(events.reduce((a,b)=>a+b.confidence,0)/total) : 0;

  totalEventsEl.textContent = total;
  criticalEventsEl.textContent = critical;
  warningEventsEl.textContent = warnings;
  avgConfidenceEl.textContent = avgConf + "%";
}

// ===== Event Modal =====
const eventModal = document.getElementById("eventModal");
const closeModal = document.getElementById("closeModal");
const modalIcon = document.getElementById("modalIcon");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalTimestamp = document.getElementById("modalTimestamp");
const modalTime = document.getElementById("modalTime");
const modalConfidence = document.getElementById("modalConfidence");
const modalConfidenceText = document.getElementById("modalConfidenceText");
const modalDetails = document.getElementById("modalDetails");

function openEventModal(event) {
  modalIcon.style.background = event.type === "critical" ? "#ff3b30" : "#ffcc00";
  modalType.textContent = event.type.toUpperCase();
  modalTitle.textContent = event.description;
  modalTimestamp.textContent = event.timestamp;
  const mins = Math.floor(event.time/60);
  const secs = event.time % 60;
  modalTime.textContent = `${mins}:${secs.toString().padStart(2,"0")}`;
  modalConfidence.style.width = event.confidence + "%";
  modalConfidenceText.textContent = event.confidence + "%";
  modalDetails.textContent = `This ${event.type} event was detected by the AI surveillance system with ${event.confidence}% confidence. Review the video footage at ${mins}:${secs.toString().padStart(2,"0")} for more context.`;

  eventModal.style.display = "flex";
}

closeModal.onclick = () => {
  eventModal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target == eventModal) eventModal.style.display = "none";
};
