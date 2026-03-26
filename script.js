// ── THEME TOGGLE ─────────────────────────────────────────────────────────────
const html = document.documentElement;
const toggle = document.getElementById('themeToggle');
const label = document.getElementById('toggleLabel');

// Respect system preference on first load
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initial = saved || (prefersDark ? 'dark' : 'light');
html.setAttribute('data-theme', initial);
label.textContent = initial === 'dark' ? 'Dark' : 'Light';

toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    label.textContent = next === 'dark' ? 'Dark' : 'Light';
    localStorage.setItem('theme', next);
});

// ── SCROLL FADE-INS ──────────────────────────────────────────────────────────
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => io.observe(el));