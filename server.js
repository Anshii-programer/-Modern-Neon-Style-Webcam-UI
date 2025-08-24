const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const snap = document.getElementById("snap");
const openCam = document.getElementById("openCam");
const photo = document.getElementById("photo");
const downloadLink = document.getElementById("downloadLink");
const ctx = canvas.getContext("2d");

// Open Camera button
openCam.addEventListener("click", () => {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      video.srcObject = stream;
    })
    .catch(err => {
      console.error("Camera not accessible:", err);
      alert("❌ Camera access denied!");
    });
});

// Take Snapshot
snap.addEventListener("click", () => {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataURL = canvas.toDataURL("image/png");
  photo.src = dataURL;

  // download link
  downloadLink.href = dataURL;
  downloadLink.style.display = "inline-block";
});

// Emoji drag-drop
let draggedEmoji = null;

document.querySelectorAll(".emoji").forEach(emoji => {
  emoji.addEventListener("dragstart", e => {
    draggedEmoji = e.target.textContent;
  });
});

canvas.addEventListener("dragover", e => {
  e.preventDefault();
});

canvas.addEventListener("drop", e => {
  e.preventDefault();
  if (draggedEmoji) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.font = "40px Arial";
    ctx.fillText(draggedEmoji, x - 20, y + 20);
  }
});
