document.getElementById('start').addEventListener('click', () => {
  document.getElementById('carta').scrollIntoView({ behavior: 'smooth' });
});
const surpriseButton = document.getElementById('surprise');
const secret = document.getElementById('secret');
surpriseButton.addEventListener('click', () => {
  secret.classList.toggle('visible');
  surpriseButton.innerHTML = secret.classList.contains('visible')
    ? 'Guarde esse carinho ♥'
    : 'Tem mais uma coisinha... <span>♡</span>';
  if (secret.classList.contains('visible')) {
    for (let i = 0; i < 22; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.textContent = Math.random() > 0.5 ? '♥' : '✧';
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.animationDelay = `${Math.random() * 0.8}s`;
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 3000);
    }
  }
});
