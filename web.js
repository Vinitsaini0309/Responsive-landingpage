const carousel = document.getElementById('body');
const prevBtn = document.getElementById('prevbtn');
const nextBtn = document.getElementById('nextbtn');

let currentAngle = 0;
const stepAngle = 60; // 360 / total cards (6)

nextBtn.addEventListener('click', () => {
  currentAngle -= stepAngle;
  carousel.style.transform = `rotateY(${currentAngle}deg)`;
});

prevBtn.addEventListener('click', () => {
  currentAngle += stepAngle;
  carousel.style.transform = `rotateY(${currentAngle}deg)`;
});