/* =========================================================
   Edgar Cabamba Pinto — Portfólio
   Interações: menu mobile, link ativo, animação de entrada,
   filtro de projetos, efeito de digitação, copiar e-mail,
   botão voltar ao topo.
   ========================================================= */

document.documentElement.classList.remove('no-js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Menu mobile ---------- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function setMenu(open) {
  navMenu.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

navToggle.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('is-open'));
});

// Fecha o menu ao clicar em um link ou apertar Esc
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
    setMenu(false);
    navToggle.focus();
  }
});

/* ---------- 2. Destaca o link da seção visível ---------- */
const navLinks = document.querySelectorAll('.nav__link');
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((section) => sectionObserver.observe(section));

/* ---------- 3. Animação de entrada ao rolar ---------- */
const revealItems = document.querySelectorAll('.reveal');

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
}

/* ---------- 4. Filtro de projetos ---------- */
const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('#projectGrid .card');
const emptyMsg = document.getElementById('emptyMsg');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((b) => {
      const active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    let visible = 0;
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      const show = filter === 'todos' || categories.includes(filter);
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('is-visible'); // garante que apareça mesmo sem rolar
        visible++;
      }
    });

    emptyMsg.hidden = visible > 0;
  });
});

/* ---------- 5. Efeito de digitação no cartão do hero ---------- */
const typed = document.getElementById('typed');
const fullText = typed.dataset.text;

if (reduceMotion) {
  typed.textContent = fullText;
} else {
  let i = 0;
  const type = () => {
    typed.textContent = fullText.slice(0, i);
    i++;
    if (i <= fullText.length) setTimeout(type, 55);
  };
  setTimeout(type, 600);
}

/* ---------- 6. Copiar e-mail ---------- */
const copyBtn = document.getElementById('copyEmail');
const emailText = document.getElementById('emailText');
const copyFeedback = document.getElementById('copyFeedback');

copyBtn.addEventListener('click', async () => {
  const email = emailText.textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.style.color = '';
    copyFeedback.textContent = 'E-mail copiado!';
  } catch {
    copyFeedback.style.color = 'var(--muted)';
    copyFeedback.textContent = 'Não foi possível copiar. Selecione o endereço acima.';
  }
  setTimeout(() => { copyFeedback.textContent = ''; }, 3000);
});

/* ---------- 7. Links ainda não preenchidos ---------- */
// Enquanto LinkedIn/GitHub não forem definidos, evita que o "#" leve ao topo.
document.querySelectorAll('[data-placeholder]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href') === '#') e.preventDefault();
  });
  link.title = `Defina o link: ${link.dataset.placeholder}`;
});

/* ---------- 8. Botão voltar ao topo ---------- */
const toTop = document.getElementById('toTop');
window.addEventListener(
  'scroll',
  () => toTop.classList.toggle('is-visible', window.scrollY > 600),
  { passive: true }
);

/* ---------- 9. Ano automático no rodapé ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
