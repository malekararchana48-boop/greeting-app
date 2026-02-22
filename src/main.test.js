import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getEl, init, selectors } from './main.js';
import * as animations from './animations.js';

function createAppDOM() {
  document.body.innerHTML = `
    <div id="app">
      <main class="card">
        <label for="name-input">Enter Your Name</label>
        <input id="name-input" type="text" placeholder="Type your name here" />
        <button id="greet-btn" type="button">Greet</button>
        <div id="greeting-output" class="greeting-output"></div>
      </main>
    </div>
    <div id="animation-container" class="animation-container"></div>
  `;
}

describe('Greeting App', () => {
  beforeEach(() => {
    createAppDOM();
    vi.spyOn(animations, 'runRandomAnimation').mockImplementation(() => {});
  });

  describe('UI on load', () => {
    it('displays label "Enter Your Name"', () => {
      const label = document.querySelector('label[for="name-input"]');
      expect(label).toBeTruthy();
      expect(label?.textContent).toBe('Enter Your Name');
    });

    it('has text input with placeholder "Type your name here"', () => {
      const input = getEl(selectors.nameInput);
      expect(input).toBeTruthy();
      expect(input?.getAttribute('placeholder')).toBe('Type your name here');
    });

    it('has button labeled "Greet"', () => {
      const btn = getEl(selectors.greetBtn);
      expect(btn).toBeTruthy();
      expect(btn?.textContent).toBe('Greet');
    });
  });

  describe('Greet button click', () => {
    it('displays "Hello" with the entered name below the button', () => {
      init();
      const input = getEl(selectors.nameInput);
      const output = getEl(selectors.greetingOutput);
      const btn = getEl(selectors.greetBtn);

      input.value = 'Alice';
      btn.click();

      expect(output.textContent).toBe('Hello, Alice!');
    });

    it('uses "Guest" when name is empty', () => {
      init();
      const input = getEl(selectors.nameInput);
      const output = getEl(selectors.greetingOutput);
      const btn = getEl(selectors.greetBtn);

      input.value = '';
      btn.click();

      expect(output.textContent).toBe('Hello, Guest!');
    });

    it('trims whitespace from name', () => {
      init();
      const input = getEl(selectors.nameInput);
      const output = getEl(selectors.greetingOutput);
      const btn = getEl(selectors.greetBtn);

      input.value = '  Bob  ';
      btn.click();

      expect(output.textContent).toBe('Hello, Bob!');
    });

    it('triggers one random animation on each click', () => {
      init();
      const btn = getEl(selectors.greetBtn);

      btn.click();
      expect(animations.runRandomAnimation).toHaveBeenCalledTimes(1);

      btn.click();
      expect(animations.runRandomAnimation).toHaveBeenCalledTimes(2);
    });
  });
});
