(() => {
  const welcome = document.getElementById('welcome');
  const letter = document.getElementById('letter');
  const continueButton = document.getElementById('continue-button');
  const backButton = document.getElementById('back-button');
  const sakuraRain = document.getElementById('sakura-rain');

  function showScreen(screenToShow, screenToHide) {
    screenToHide.classList.remove('is-active');
    screenToHide.setAttribute('aria-hidden', 'true');
    screenToHide.inert = true;

    screenToShow.classList.add('is-active');
    screenToShow.setAttribute('aria-hidden', 'false');
    screenToShow.inert = false;
    screenToShow.scrollTo({ top: 0, behavior: 'smooth' });
  }

  continueButton.addEventListener('click', () => showScreen(letter, welcome));
  backButton.addEventListener('click', () => showScreen(welcome, letter));

  // Decorative sakura petals. They are generated even when the device requests
  // reduced motion; in that case they drift more slowly instead of disappearing.
  if (sakuraRain) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.matchMedia('(max-width: 600px)').matches;
    const petalCount = prefersReducedMotion ? (isSmallScreen ? 12 : 18) : (isSmallScreen ? 25 : 42);

    for (let index = 0; index < petalCount; index += 1) {
      const petal = document.createElement('span');
      const duration = prefersReducedMotion ? 24 + Math.random() * 9 : 10 + Math.random() * 8;
      const size = 10 + Math.random() * 9;
      const driftA = `${Math.round(-9 + Math.random() * 18)}vw`;
      const driftB = `${Math.round(-10 + Math.random() * 20)}vw`;

      petal.className = 'sakura-petal';
      petal.setAttribute('aria-hidden', 'true');
      petal.style.setProperty('--left', `${Math.random() * 100}%`);
      petal.style.setProperty('--size', `${size.toFixed(1)}px`);
      petal.style.setProperty('--opacity', (0.58 + Math.random() * 0.3).toFixed(2));
      petal.style.setProperty('--duration', `${duration.toFixed(1)}s`);
      petal.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(1)}s`);
      petal.style.setProperty('--drift-a', driftA);
      petal.style.setProperty('--drift-b', driftB);
      sakuraRain.appendChild(petal);
    }
  }
})();
