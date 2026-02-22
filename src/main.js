import { runRandomAnimation } from './animations.js';

const selectors = {
  nameInput: '#name-input',
  greetBtn: '#greet-btn',
  greetingOutput: '#greeting-output',
};

function getEl(selector) {
  return document.querySelector(selector);
}

function init() {
  const nameInput = getEl(selectors.nameInput);
  const greetBtn = getEl(selectors.greetBtn);
  const greetingOutput = getEl(selectors.greetingOutput);

  if (!nameInput || !greetBtn || !greetingOutput) return;

  greetBtn.addEventListener('click', () => {
    const name = (nameInput.value || '').trim();
    const displayName = name || 'Guest';
    greetingOutput.textContent = `Hello, ${displayName}!`;
    runRandomAnimation();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export { getEl, selectors, init };
