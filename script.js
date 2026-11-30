const toggle = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('antey-theme');
if (savedTheme === 'dark') { document.body.classList.add('dark'); toggle.textContent = '☾'; }
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const dark = document.body.classList.contains('dark');
  toggle.textContent = dark ? '☾' : '☼';
  localStorage.setItem('antey-theme', dark ? 'dark' : 'light');
});

// Give the page a tiny bit of life when it arrives.
window.addEventListener('load', () => {
  document.querySelector('.hero-copy').animate(
    [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
  );
});
