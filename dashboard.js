const playBtn = document.getElementById("playBtn");
const backBtn = document.getElementById("backBtn");
const forwardBtn = document.getElementById("forwardBtn");
const muteBtn = document.getElementById("muteBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const seekSlider = document.getElementById("seekSlider");
const volumeSlider = document.getElementById("volumeSlider");
const videoScreen = document.getElementById("videoScreen");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");

let isPlaying = false;
let isMuted = false;
let currentTime = 0;
const duration = 596;
let interval;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2,'0')}`;
}

playBtn.addEventListener("click", () => {
  isPlaying = !isPlaying;
  playBtn.innerHTML = isPlaying ? "<span>⏸</span>" : "<span>▶</span>";
  videoScreen.textContent = isPlaying ? "▶" : "⏸";

  if(isPlaying){
    interval = setInterval(() => {
      currentTime++;
      if(currentTime >= duration){
        currentTime = 0;
        isPlaying = false;
        playBtn.innerHTML = "<span>▶</span>";
        clearInterval(interval);
      }
      seekSlider.value = currentTime;
      currentTimeDisplay.textContent = formatTime(currentTime);
    },1000);
  } else { clearInterval(interval); }
});

backBtn.addEventListener("click", () => {
  currentTime = Math.max(0, currentTime-10);
  seekSlider.value = currentTime;
  currentTimeDisplay.textContent = formatTime(currentTime);
});

forwardBtn.addEventListener("click", () => {
  currentTime = Math.min(duration, currentTime+10);
  seekSlider.value = currentTime;
  currentTimeDisplay.textContent = formatTime(currentTime);
});

muteBtn.addEventListener("click", () => {
  isMuted = !isMuted;
  muteBtn.innerHTML = isMuted ? "<span>🔇</span>" : "<span>🔊</span>";
  volumeSlider.value = isMuted ? 0 : 75;
});

seekSlider.addEventListener("input", (e)=>{
  currentTime = e.target.value;
  currentTimeDisplay.textContent = formatTime(currentTime);
});

fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    videoScreen.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

const sidebarContent = document.getElementById("sidebarContent");
const eventFilter = document.getElementById("eventFilter");
const eventCount = document.getElementById("eventCount");

// Dummy detection events
let detectionEvents = [
  { id: 1, type: "critical", description: "Unauthorized access detected", time: 50, timestamp: "12:10:05", confidence: 95 },
  { id: 2, type: "warning", description: "Suspicious movement", time: 120, timestamp: "12:12:10", confidence: 80 },
  { id: 3, type: "critical", description: "Fire alarm triggered", time: 300, timestamp: "12:15:00", confidence: 90 },
  { id: 4, type: "warning", description: "Door left open", time: 400, timestamp: "12:18:45", confidence: 70 },
];

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2,"0")}`;
}

function renderSidebar(filter = "all") {
  const filteredEvents = detectionEvents.filter(e => filter === "all" ? true : e.type === filter);
  eventCount.textContent = `${filteredEvents.length} events detected`;

  sidebarContent.innerHTML = "";

  if(filteredEvents.length === 0) {
    sidebarContent.innerHTML = `
      <div class="no-events">
        <p>No events detected yet</p>
        <p class="subtext">System is monitoring for suspicious activity</p>
      </div>
    `;
    return;
  }

  filteredEvents.forEach(event => {
    const div = document.createElement("div");
    div.className = `event-item ${event.type}`;
    div.innerHTML = `
      <p><strong>${event.type.toUpperCase()}</strong> - ${formatTime(event.time)}</p>
      <p>${event.description}</p>
      <p>${event.timestamp} | ${event.confidence}% confident</p>
    `;
    div.addEventListener("click", () => {
      alert(`Event clicked: ${event.description}`);
    });
    sidebarContent.appendChild(div);
  });
}

// Initial render
renderSidebar();

// Filter change
eventFilter.addEventListener("change", (e) => {
  renderSidebar(e.target.value);
});
