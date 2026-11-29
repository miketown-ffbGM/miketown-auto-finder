const links = [...document.querySelectorAll('nav a')];
const views = [...document.querySelectorAll('[data-view]')];
const heading = document.querySelector('h1');

function showView(moveFocus) {
  const activeLink = links.find(link => link.hash === location.hash) ?? links[0];
  if (location.hash === '#main') return;

  for (const link of links) {
    if (link === activeLink) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const view of views) {
    view.hidden = '#' + view.id !== activeLink.hash;
  }

  heading.textContent = activeLink.textContent;
  document.title = heading.textContent + ' | MIKETOWN Auto Finder';
  if (moveFocus) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

showView(false);
window.addEventListener('hashchange', () => showView(true));
