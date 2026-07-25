// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// scroll progress bar
const progressBar = document.getElementById('scroll-progress');
function updateProgress(){
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
}
window.addEventListener('scroll', updateProgress);
updateProgress();

// active nav link on scroll
const navLinks = document.querySelectorAll('.nav-links a');
const sections = [...navLinks].map(l => document.querySelector(l.getAttribute('href')));
function updateActiveNav(){
  let current = sections[0];
  sections.forEach(s => { if (s && window.scrollY >= s.offsetTop - 160) current = s; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// back-to-top visibility
const backToTop = document.getElementById('back-to-top');
function updateBackToTop(){
  backToTop.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
}
window.addEventListener('scroll', updateBackToTop);
updateBackToTop();

// resume download confirmation
const resumeLink = document.getElementById('resume-link');
if (resumeLink){
  const originalText = resumeLink.textContent;
  resumeLink.addEventListener('click', () => {
    resumeLink.textContent = 'Downloaded ✓';
    setTimeout(() => { resumeLink.textContent = originalText; }, 2200);
  });
}

// project case-study modal
const modal = document.getElementById('project-modal');
const pmTitle = document.getElementById('pm-title');
const pmRole = document.getElementById('pm-role');
const pmStack = document.getElementById('pm-stack');
const pmOutcome = document.getElementById('pm-outcome');
let lastFocused = null;

function openModal(card){
  pmTitle.textContent = card.querySelector('h3').textContent;
  pmRole.textContent = card.dataset.role || '—';
  pmStack.textContent = card.dataset.stack || '—';
  pmOutcome.textContent = card.dataset.outcome || '—';
  lastFocused = document.activeElement;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  modal.querySelector('.pm-close').focus();
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}
document.querySelectorAll('.work-item[data-role]').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a.wlink')) return; // let the GitHub link navigate normally
    openModal(card);
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
  });
});
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

// email copy micro-feedback (same confirmation pattern as resume button)
const emailLink = document.querySelector('.contact-links a[href^="mailto:"]');
if (emailLink){
  const emailOriginal = emailLink.textContent;
  emailLink.addEventListener('click', () => {
    const address = emailLink.getAttribute('href').replace('mailto:', '');
    if (navigator.clipboard) navigator.clipboard.writeText(address).catch(() => {});
    emailLink.textContent = 'Copied ✓';
    setTimeout(() => { emailLink.textContent = emailOriginal; }, 2200);
  });
}

// custom cursor: dot follows instantly, ring trails with easing
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (cursorDot && cursorRing && supportsFinePointer){
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let started = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    if (!started){ ringX = mouseX; ringY = mouseY; started = true; }
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = cursorRing.classList.contains('hover') ? '1' : '.6';
  });

  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll(
    'a, button, .work-item, .cert-card, [role="button"], input, textarea'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.classList.add('hover');
      cursorDot.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('hover');
      cursorDot.classList.remove('hover');
    });
  });

  window.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
} else if (cursorDot && cursorRing){
  cursorDot.style.display = 'none';
  cursorRing.style.display = 'none';
}

