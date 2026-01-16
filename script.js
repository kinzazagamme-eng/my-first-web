const messages = [
  "วันนี้ยิ้มเยอะ ๆ นะ 😊",
  "เก่งเเล้วนะ สู้ ๆ นะ! 💪",
  "กำลังใจให้เธอทุกวัน 💌",
  "ขอให้วันนี้เป็นวันดี ๆ 🌸",
  "มีความสุขมากๆนะ! 🎉",
];

function showMessage() {
  const randomIndex = Math.floor(Math.random() * messages.length);
  document.getElementById("message").textContent = messages[randomIndex];
}
