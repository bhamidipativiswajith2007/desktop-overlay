const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const socket = io("https://desktop-overlay.onrender.com");

socket.on("draw", (data) => {
  drawLine(data.x, data.y);
});
//for msgs
socket.on("message", (msg) => {

  console.log(msg);

  ctx.font = "50px Arial";

  ctx.fillStyle = "red";

  ctx.fillText(msg, 100, 100);

});
//
function drawLine(x, y) {
  ctx.fillStyle = "red";

  ctx.beginPath();

  ctx.arc(x, y, 5, 0, Math.PI * 2);

  ctx.fill();
}