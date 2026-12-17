(() => {
  'use strict';

  // ------------------------------------------------------------
  // 1) NUOTRAUKOS IR JŲ TEKSTAI
  // ------------------------------------------------------------
  // KIEKVIENAS objektas = viena skaidrė. Kopijuok eilutę { image, text },
  // pakeisk nuotraukos kelią ir tekstą. Gali pridėti tiek objektų, kiek nori.
  // Nuotraukas dėk į „photos“ aplanką (pvz. photos/foto-1.jpg).
  const slides = [
  {
    image: 'photos/musu_pirmas_susitikimas.JPEG',
    text: 'Pirmas Musu susitikimas - Krown Autoshow Kaunas!'
  },
  {
    image: 'photos/Musu_Pirmas_Driftas.JPG',
    text: 'Musu pirmas kartas kai buvom drifte ir pirmas kartas kaip pravežiau!'
  },
  {
    image: 'photos/Musu_Antras_driftas.JPG',
    text: 'Tai iki po šiai dienai, vienas iš fainiausiu savaitgaliu per visus 17 metu mano gyvenimo.'
  },
  {
    image: 'photos/maistas.PNG',
    text: 'Pirmas kartas kai kartu kepem maista!'
  },
  {
    image: 'photos/pirmas_iskeptas_meal.png',
    text: 'Va čia tai peak buvo!!!!!'
  },
  {
    image: 'photos/mocha_bando_valgyt_ryzius.png',
    text: 'Rytas prieš drifta ir mocha bande tavo ryžius valgyt XDDDD'
  },
  {
    image: 'photos/vilte_su_mocha.PNG',
    text: 'irrrrrrrrrrrr užbaigt šita slideshow, you with mocha!!!'
  },
];

  // ------------------------------------------------------------
  // 2) PUSLAPIŲ ELEMENTAI IR PERJUNGIMAS
  // ------------------------------------------------------------
  const welcome = document.getElementById('welcome');
  const letter = document.getElementById('letter');
  const slideshow = document.getElementById('slideshow');
  const finale = document.getElementById('finale');
  const allScreens = [welcome, letter, slideshow, finale];
  const sakuraRain = document.getElementById('sakura-rain');

  function showScreen(target) {
    allScreens.forEach((screen) => {
      const active = screen === target;
      screen.classList.toggle('is-active', active);
      screen.setAttribute('aria-hidden', String(!active));
      screen.inert = !active;
      if (active) screen.scrollTo({ top: 0, behavior: 'instant' });
    });
    document.body.classList.toggle('is-finale', target === finale);
  }

  document.getElementById('continue-button').addEventListener('click', () => showScreen(letter));
  document.getElementById('back-button').addEventListener('click', () => showScreen(welcome));
  document.getElementById('open-slideshow').addEventListener('click', () => {
    currentSlide = 0;
    renderSlide();
    showScreen(slideshow);
  });
  document.getElementById('slideshow-back').addEventListener('click', () => showScreen(letter));
  document.getElementById('restart-button').addEventListener('click', () => showScreen(welcome));

  // ------------------------------------------------------------
  // 3) SKAIDRIŲ PERŽIŪRA
  // ------------------------------------------------------------
  let currentSlide = 0;
  const slideImage = document.getElementById('slide-image');
  const slidePlaceholder = document.getElementById('slide-image-placeholder');
  const slideCaption = document.getElementById('slide-caption');
  const slideCounter = document.getElementById('slide-counter');
  const progressFill = document.getElementById('slide-progress-fill');
  const previousButton = document.getElementById('previous-slide');
  const nextButton = document.getElementById('next-slide');

  function renderSlide() {
    if (!slides.length) {
      slideImage.removeAttribute('src');
      slideImage.hidden = true;
      slidePlaceholder.classList.add('is-visible');
      slideCaption.textContent = 'Įrašyk nuotraukas į slides sąrašą faile script.js.';
      slideCounter.textContent = '00 / 00';
      progressFill.style.width = '0%';
      previousButton.disabled = true;
      nextButton.textContent = 'Pabaiga';
      return;
    }

    const slide = slides[currentSlide];
    slideImage.hidden = false;
    slideImage.alt = `Prisiminimo nuotrauka ${currentSlide + 1}`;
    slideImage.onload = () => {
      slidePlaceholder.classList.remove('is-visible');
      slideImage.classList.remove('image-unavailable');
    };
    slideImage.onerror = () => {
      slideImage.classList.add('image-unavailable');
      slidePlaceholder.classList.add('is-visible');
    };
    slideImage.src = slide.image;
    slideCaption.textContent = slide.text || '';
    slideCounter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    progressFill.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
    previousButton.disabled = currentSlide === 0;
    nextButton.innerHTML = currentSlide === slides.length - 1 ? '✓' : '→';
    nextButton.setAttribute('aria-label', currentSlide === slides.length - 1 ? 'Užbaigti peržiūrą' : 'Kita nuotrauka');
  }

  function previousSlide() {
    if (!slides.length || currentSlide <= 0) return;
    currentSlide -= 1;
    renderSlide();
  }

  function nextSlide() {
    if (!slides.length) {
      showScreen(finale);
      return;
    }
    if (currentSlide < slides.length - 1) {
      currentSlide += 1;
      renderSlide();
    } else {
      showScreen(finale);
    }
  }

  previousButton.addEventListener('click', previousSlide);
  nextButton.addEventListener('click', nextSlide);

  // Klaviatūros rodyklės veikia tik tada, kai atidaryta skaidrių peržiūra.
  document.addEventListener('keydown', (event) => {
    if (!slideshow.classList.contains('is-active')) return;
    if (event.key === 'ArrowLeft') previousSlide();
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      nextSlide();
    }
    if (event.key === 'Escape') showScreen(letter);
  });

  // Perbraukimas į kairę / dešinę telefone.
  let touchStartX = 0;
  let touchStartY = 0;
  slideshow.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });
  slideshow.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
      if (deltaX < 0) nextSlide();
      else previousSlide();
    }
  }, { passive: true });

  renderSlide();

  // ------------------------------------------------------------
  // 4) KRINTANČIOS SAKUROS — matomos visuose puslapiuose, finaliniame jų daugiau.
  // ------------------------------------------------------------
  function createPetals() {
    if (!sakuraRain) return;
    const mobile = window.matchMedia('(max-width: 600px)').matches;
    const count = mobile ? 22 : 36;
    for (let index = 0; index < count; index += 1) {
      const petal = document.createElement('span');
      const duration = 13 + Math.random() * 14;
      const size = 8 + Math.random() * 9;
      petal.className = 'sakura-petal';
      petal.setAttribute('aria-hidden', 'true');
      petal.style.setProperty('--left', `${Math.random() * 100}%`);
      petal.style.setProperty('--size', `${size.toFixed(1)}px`);
      petal.style.setProperty('--opacity', (0.36 + Math.random() * 0.38).toFixed(2));
      petal.style.setProperty('--duration', `${duration.toFixed(1)}s`);
      petal.style.setProperty('--delay', `${(-Math.random() * duration).toFixed(1)}s`);
      petal.style.setProperty('--drift-a', `${Math.round(-8 + Math.random() * 16)}vw`);
      petal.style.setProperty('--drift-b', `${Math.round(-10 + Math.random() * 20)}vw`);
      sakuraRain.appendChild(petal);
    }
  }
  createPetals();

  // ------------------------------------------------------------
  // 5) FEJERVERKAI FINALINIAME EKRANE (canvas, be papildomų bibliotekų)
  // ------------------------------------------------------------
  const canvas = document.getElementById('fireworks');
  const context = canvas.getContext('2d');
  let canvasWidth = 0;
  let canvasHeight = 0;
  let particles = [];
  let lastBurst = 0;
  const fireworkColors = ['#ffd4d8', '#ff758d', '#f4c7a1', '#fff1df', '#c98caa'];

  function resizeFireworks() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.floor(canvasWidth * ratio);
    canvas.height = Math.floor(canvasHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  window.addEventListener('resize', resizeFireworks);
  resizeFireworks();

  function burstFirework() {
    const x = canvasWidth * (0.12 + Math.random() * 0.76);
    const y = canvasHeight * (0.12 + Math.random() * 0.48);
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 34 + Math.floor(Math.random() * 28);
    for (let index = 0; index < particleCount; index += 1) {
      const angle = (Math.PI * 2 * index) / particleCount;
      const speed = 0.8 + Math.random() * 3.2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.006 + Math.random() * 0.009,
        radius: 1 + Math.random() * 1.8,
        color
      });
    }
  }

  function animateFireworks(timestamp) {
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    const isFinaleVisible = finale.classList.contains('is-active');
    if (isFinaleVisible && timestamp - lastBurst > 850 + Math.random() * 700) {
      burstFirework();
      lastBurst = timestamp;
    }

    particles = particles.filter((particle) => particle.alpha > 0.035);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.012;
      particle.vx *= 0.992;
      particle.vy *= 0.992;
      particle.alpha -= particle.decay;
      context.globalAlpha = Math.max(0, particle.alpha);
      context.fillStyle = particle.color;
      context.shadowBlur = 12;
      context.shadowColor = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
    context.shadowBlur = 0;
    window.requestAnimationFrame(animateFireworks);
  }
  window.requestAnimationFrame(animateFireworks);
})();
