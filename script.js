/* Progressive enhancement: content remains available without JavaScript. */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('reveal-pending');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-pending');
        observer.observe(element);
      }
    });
    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      document.querySelectorAll('.reveal-pending').forEach(el => el.classList.remove('reveal-pending'));
    });
  }
})();

/* Each character moves independently. Visitors can pause the scene; hidden
   scenes stop spending frames and reduced-motion preferences take precedence. */
(() => {
  const scene = document.querySelector('.hero-universe');
  const button = scene?.querySelector('.motion-toggle');
  if (!scene || !button) return;
  const replay = scene.querySelector('.motion-replay');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  const bounds = scene.getBoundingClientRect();
  let inViewport = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0) >= bounds.height * .2;
  let replayFrame = 0;
  scene.classList.add('cinematic', 'motion-loading');
  // Run the scene only when its illustrations are ready. On small screens,
  // the observer holds the timeline until the visitor reaches the characters.
  Promise.allSettled([...scene.querySelectorAll('.character img')].map(image =>
    typeof image.decode === 'function' ? image.decode() : Promise.resolve()
  )).then(() => scene.classList.remove('motion-loading'));
  function sync() {
    scene.classList.toggle('motion-paused', userPaused || reducedMotion.matches);
    scene.classList.toggle('motion-offscreen', !inViewport || document.hidden);
    button.disabled = reducedMotion.matches;
    if (replay) replay.disabled = reducedMotion.matches;
    button.setAttribute('aria-pressed', String(userPaused || reducedMotion.matches));
    button.textContent = reducedMotion.matches
      ? 'Movimento reduzido ativo'
      : userPaused ? 'Retomar animações' : 'Pausar animações';
  }
  button.addEventListener('click', () => {
    userPaused = !userPaused;
    sync();
  });
  replay?.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    if (window.matchMedia('(max-width: 760px)').matches) {
      scene.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      scene.closest('.hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    cancelAnimationFrame(replayFrame);
    userPaused = false;
    scene.classList.remove('cinematic');
    scene.classList.add('motion-loading');
    sync();
    // Two frames reset only the arrival layers, without forced layout reads.
    replayFrame = requestAnimationFrame(() => {
      replayFrame = requestAnimationFrame(() => {
        scene.classList.add('cinematic');
        scene.classList.remove('motion-loading');
      });
    });
  });
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting && entry.intersectionRatio >= .2;
      sync();
    }, { threshold: [0, .2] });
    observer.observe(scene);
  }
  sync();
})();

/* Comic chapters use real content and native tab keyboard conventions. */
(() => {
  const tabs = [...document.querySelectorAll('[data-chapter]')];
  const panel = document.getElementById('chapter-panel');
  if (!panel || !tabs.length) return;
  const chapters = {
    shows: {
      title: 'CARA A CARA<br>COM A AVENTURA.',
      copy: 'A próxima surpresa pode aparecer entre uma fatia e outra. Heróis e personagens circulam pelo salão e entram em cena nos shows ao vivo.',
      note: 'Consulte a equipe para saber os personagens e a programação da sua visita.',
      image: 'assets/photo-7.jpg',
      alt: 'Cenários iluminados do salão temático Heróis QG',
      caption: 'CENÁRIOS DO QG · TERESÓPOLIS',
      sound: 'WOW!'
    },
    cenario: {
      title: 'DENTRO DO QG.<br>FORA DO COMUM.',
      copy: 'Murais, iluminação e estátuas em tamanho real transformam cada canto em cenário. Escolha sua pose: essa história merece uma foto.',
      note: 'Um universo temático para explorar entre uma rodada de pizza e outra.',
      image: 'assets/photo-1.jpg',
      alt: 'Mesas, iluminação colorida e decoração temática no salão do QG',
      caption: 'CADA CANTO, UMA NOVA HISTÓRIA',
      sound: 'FLASH!'
    },
    familia: {
      title: 'A MELHOR EQUIPE?<br>A SUA FAMÍLIA.',
      copy: 'Reúna os grandes heróis à mesa e deixe os pequenos descobrirem sua base secreta. Rodízio, personagens e espaço kids com monitores na mesma noite.',
      note: 'Área kids: taxa única de R$ 10 por criança. Consulte as condições com a equipe.',
      image: 'assets/photo-8.jpg',
      alt: 'Espaço kids com piscina de bolinhas e escorrega',
      caption: 'A BASE SECRETA DOS MINI-HERÓIS',
      sound: 'YEAH!'
    }
  };
  const image = document.getElementById('experience-image');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 'shows';
  function select(tab, keyboard = false) {
    const key = tab.dataset.chapter;
    if (key === current) return;
    const chapter = chapters[key];
    current = key;
    tabs.forEach(button => {
      const active = button === tab;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    document.getElementById('chapter-title').innerHTML = chapter.title;
    document.getElementById('chapter-copy').textContent = chapter.copy;
    document.getElementById('chapter-note').textContent = chapter.note;
    document.querySelector('.chapter-sound').textContent = chapter.sound;
    document.getElementById('experience-caption').textContent = chapter.caption;
    image.src = chapter.image;
    image.alt = chapter.alt;
    // Keyboard changes are immediate; pointer changes receive brief feedback.
    if (!keyboard && !reducedMotion.matches && typeof panel.animate === 'function') {
      panel.getAnimations().forEach(animation => animation.cancel());
      panel.animate([{opacity: .4, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}], {
        duration: 220, easing: 'cubic-bezier(.23,1,.32,1)'
      });
    }
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => select(tab, event.detail === 0));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      select(tabs[next], true);
    });
  });
})();

/* The pass updates from the same controls used to compose the WhatsApp message. */
(() => {
  const form = document.getElementById('bookForm');
  if (!form) return;
  const adults = document.getElementById('f-adults');
  const kids = document.getElementById('f-kids');
  const date = document.getElementById('f-date');
  const time = document.getElementById('f-time');
  function recap() {
    const adultCount = Number(adults.value);
    const kidCount = Number(kids.value);
    const adultText = adultCount === 1 ? '1 adulto' : `${adultCount} adultos`;
    const kidText = kidCount === 0 ? 'sem crianças' : kidCount === 1 ? '1 criança' : `${kidCount} crianças`;
    document.getElementById('booking-team').textContent = `${adultText} · ${kidText}`;
    const parts = date.value.split('-');
    const day = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : 'Escolha a data';
    document.getElementById('booking-when').textContent = `${day} · chegada às ${time.value}`;
  }
  form.addEventListener('input', recap);
  form.addEventListener('change', recap);
  // The legacy stepper handlers run before the click bubbles to this form.
  form.addEventListener('click', event => {
    if (event.target.closest('[data-step]')) recap();
  });
  document.addEventListener('DOMContentLoaded', recap, {once: true});
})();
