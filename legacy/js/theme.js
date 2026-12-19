document.documentElement.classList.add('js');
try {
  // Dark is the default cinematic look; a saved choice from the toggle wins.
  document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') || 'dark';
} catch (error) {
  document.documentElement.dataset.theme = 'dark';
}

// Safety net: if the main script never runs, show all content instead of leaving it hidden.
setTimeout(function () {
  if (!window.__portfolioFx) document.documentElement.classList.add('no-fx', 'is-ready');
}, 3000);
