const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const snapBtn = document.getElementById("snapBtn");
const statusEl = document.getElementById("status");

let stream = null;

// Start Camera
startBtn.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" }, // selfie cam
      audio: false
    });
    video.srcObject = stream;
    statusEl.textContent = "Camera started. Say cheese! 😄";
  } catch (err) {
    console.error(err);
    alert("Camera not accessible: " + err.message);
    statusEl.textContent = "Error: camera permission denied.";
  }
});

// Stop Camera
stopBtn.addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    video.srcObject = null;
    stream = null;
    statusEl.textContent = "Camera stopped. 👋";
  }
});

// Snapshot (downloads PNG)
snapBtn.addEventListener("click", () => {
  if (!stream) {
    statusEl.textContent = "Start camera first!";
    return;
  }
  // draw current frame to hidden canvas
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");

  // mirror snapshot to match preview
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // trigger download
  const link = document.createElement("a");
  link.download = `snapshot_${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();

  statusEl.textContent = "Snapshot saved! ✅";
});
