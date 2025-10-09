const pauseCheckbox = document.getElementById("pauseAlert"); // matches HTML
const demoBtn = document.getElementById("demoBtn");
const uploadBtn = document.getElementById('uploadBtn');
const videoUpload = document.getElementById('videoUpload');
// const videoScreen = document.getElementById('videoScreen');

let pauseOnAlert = false;
let isAnalyzing = false;

// Pause on Alert toggle
pauseCheckbox.addEventListener("change", (e) => {
  pauseOnAlert = e.target.checked;
  console.log("Pause on Alert:", pauseOnAlert);
});


demoBtn.addEventListener('click', () => {
  demoBtn.textContent = "Analyzing....";
  demoBtn.disabled = true; 
});


uploadBtn.addEventListener('click', () => {
  videoUpload.click(); // Open file selector
});

videoUpload.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const fileURL = URL.createObjectURL(file);
    videoScreen.src = fileURL;
    videoScreen.load();
    videoScreen.play();
  }
});