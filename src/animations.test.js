import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  clearCurrentAnimation,
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
  runRandomAnimation,
  ANIMATIONS,
} from './animations.js';

function createContainer() {
  const container = document.createElement('div');
  container.id = 'animation-container';
  document.body.appendChild(container);
  return container;
}

describe('Animations', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    createContainer();
  });

  afterEach(() => {
    clearCurrentAnimation();
  });

  describe('Three background animations', () => {
    it('defines exactly 3 animations', () => {
      expect(ANIMATIONS).toHaveLength(3);
      expect(ANIMATIONS).toContain(runConfetti);
      expect(ANIMATIONS).toContain(runPartyPopper);
      expect(ANIMATIONS).toContain(runGlowingBurst);
    });

    it('runConfetti adds particles to container', () => {
      runConfetti();
      const container = document.getElementById('animation-container');
      const particles = container.querySelectorAll('.particle');
      expect(particles.length).toBeGreaterThan(0);
    });

    it('runPartyPopper adds particles to container', () => {
      runPartyPopper();
      const container = document.getElementById('animation-container');
      const particles = container.querySelectorAll('.particle');
      expect(particles.length).toBeGreaterThan(0);
    });

    it('runGlowingBurst adds burst element to container', () => {
      runGlowingBurst();
      const container = document.getElementById('animation-container');
      const burst = container.querySelector('.burst-circle');
      expect(burst).toBeTruthy();
    });
  });

  describe('Random animation', () => {
    it('runRandomAnimation runs exactly one animation', () => {
      const container = document.getElementById('animation-container');
      runRandomAnimation();
      expect(container.children.length).toBeGreaterThan(0);
    });

    it('runRandomAnimation can run any of the three (no overlap check via clear)', () => {
      runRandomAnimation();
      const container = document.getElementById('animation-container');
      const hasParticles = container.querySelectorAll('.particle').length > 0;
      const hasBurst = container.querySelector('.burst-circle') != null;
      expect(hasParticles || hasBurst).toBe(true);
    });
  });

  describe('No overlap / clear properly', () => {
    it('clearCurrentAnimation clears container', () => {
      runConfetti();
      const container = document.getElementById('animation-container');
      expect(container.children.length).toBeGreaterThan(0);
      clearCurrentAnimation();
      expect(container.innerHTML).toBe('');
    });

    it('starting new animation clears previous', () => {
      runConfetti();
      const container = document.getElementById('animation-container');
      expect(container.children.length).toBeGreaterThan(0);

      runGlowingBurst();
      expect(container.children.length).toBe(1);
      expect(container.querySelector('.burst-circle')).toBeTruthy();
    });
  });
});
