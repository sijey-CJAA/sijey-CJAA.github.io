document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('modeToggle');
  const body = document.body;
  const nav = document.querySelector('.navigation');
  const navSmallTexts = document.querySelectorAll('.nav-small');
  const cards = document.querySelectorAll('.card');

  let darkMode = false;

  function applyThemeClass() {
    if (darkMode) {
      body.classList.add('dark-mode');
      toggleBtn.textContent = '☀️ Light';
    } else {
      body.classList.remove('dark-mode');
      toggleBtn.textContent = '🌙 Night';
    }
  }

  function toggleTheme() {
    darkMode = !darkMode;
    applyThemeClass();
  }

  applyThemeClass();

  toggleBtn.addEventListener('click', toggleTheme);
  toggleBtn.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggleBtn.click();
    }
  });

  const certModal = document.getElementById('certModal');
  const certModalImg = document.getElementById('certModalImg');
  const certModalLabel = document.getElementById('certModalLabel');

  if (certModal && certModalImg && certModalLabel) {
    certModal.addEventListener('show.bs.modal', event => {
      const certFrame = event.relatedTarget;
      if (!certFrame) return;

      const certSrc = certFrame.dataset.certSrc;
      const certTitle = certFrame.dataset.certTitle || 'Certificate Preview';

      certModalLabel.textContent = certTitle;
      certModalImg.alt = certTitle;
      certModalImg.removeAttribute('src');
      certModalImg.src = certSrc;
    });

    certModal.addEventListener('hidden.bs.modal', () => {
      certModalLabel.textContent = 'Certificate Preview';
      certModalImg.alt = 'Certificate Preview';
      certModalImg.removeAttribute('src');
    });
  }
});
