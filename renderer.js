const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const socket = io("http://localhost:3000");

socket.on("draw", (data) => {
  drawLine(data.x, data.y);
});

function drawLine(x, y) {
  ctx.fillStyle = "red";

  ctx.beginPath();

  ctx.arc(x, y, 5, 0, Math.PI * 2);

  ctx.fill();
}