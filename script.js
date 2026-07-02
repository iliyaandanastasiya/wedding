// Генерация звёзд
function createStars() {
  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars';
  document.body.prepend(starsContainer);

  const starCount = 150;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = `\${Math.random() * 2 + 1}px`;
    star.style.height = star.style.width;
    star.style.left = `\${Math.random() * 100}vw`;
    star.style.top = `\${Math.random() * 100}vh`;
    star.style.animationDuration = `\${Math.random() * 3 + 2}s`;
    star.style.animationDelay = `\${Math.random() * 5}s`;
    starsContainer.appendChild(star);
  }
}

// Таймер обратного отсчёта
function startCountdown() {
  const weddingDate = new Date('August 30, 2026 00:00:00').getTime();

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  const x = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = days.toString().padStart(2, '0');
    hoursEl.innerText = hours.toString().padStart(2, '0');
    minutesEl.innerText = minutes.toString().padStart(2, '0');
    secondsEl.innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
      clearInterval(x);
      document.querySelector('.countdown-section h2').innerText = 'Свадьба состоялась!';
      daysEl.innerText = '00';
      hoursEl.innerText = '00';
      minutesEl.innerText = '00';
      secondsEl.innerText = '00';
    }
  }, 1000);
}

// Запуск
createStars();
startCountdown();
