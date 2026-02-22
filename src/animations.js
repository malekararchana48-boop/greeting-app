const CONTAINER_ID = 'animation-container';
const ANIMATION_DURATION_MS = 2800;

let currentCleanup = null;
let currentTimeouts = [];

function getContainer() {
  return document.getElementById(CONTAINER_ID);
}

/**
 * Clear any running animation and scheduled timeouts. Call before starting a new animation.
 */
export function clearCurrentAnimation() {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }
  currentTimeouts.forEach((t) => clearTimeout(t));
  currentTimeouts = [];
  const container = getContainer();
  if (container) {
    container.innerHTML = '';
  }
}


/**
 * Confetti: falling colored pieces from the top.
 */
export function runConfetti() {
  clearCurrentAnimation();
  const container = getContainer();
  if (!container) return;

  const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#f43f5e'];
  const count = 55;
  const particles = [];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `
      width: ${6 + Math.random() * 10}px;
      height: ${6 + Math.random() * 10}px;
      left: ${Math.random() * 100}vw;
      top: -20px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '2px' : '50%'};
      animation: confetti-fall ${1.8 + Math.random() * 1.2}s ease-out forwards;
      animation-delay: ${Math.random() * 0.3}s;
    `;
    container.appendChild(el);
    particles.push(el);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes confetti-fall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(105vh) rotate(720deg); opacity: 0.6; }
    }
  `;
  document.head.appendChild(style);
  const removeStyle = () => style.remove();

  const id = setTimeout(() => {
    clearCurrentAnimation();
    removeStyle();
  }, ANIMATION_DURATION_MS);
  currentTimeouts.push(id);
  currentCleanup = () => {
    clearTimeout(id);
    removeStyle();
    container.innerHTML = '';
  };
}

/**
 * Party popper: burst of particles from center outward.
 */
export function runPartyPopper() {
  clearCurrentAnimation();
  const container = getContainer();
  if (!container) return;

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const colors = ['#fbbf24', '#f97316', '#ef4444', '#ec4899', '#8b5cf6', '#06b6d4'];
  const count = 45;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const velocity = 8 + Math.random() * 12;
    const tx = Math.cos(angle) * velocity * 40;
    const ty = Math.sin(angle) * velocity * 40;
    const el = document.createElement('div');
    el.className = 'particle';
    const size = 4 + Math.random() * 8;
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${centerX}px;
      top: ${centerY}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      transform: translate(-50%, -50%);
      animation: popper-burst 2s ease-out forwards;
      --tx: ${tx}px;
      --ty: ${ty}px;
    `;
    container.appendChild(el);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes popper-burst {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% {
        transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0.3);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  const removeStyle = () => style.remove();

  const id = setTimeout(() => {
    clearCurrentAnimation();
    removeStyle();
  }, ANIMATION_DURATION_MS);
  currentTimeouts.push(id);
  currentCleanup = () => {
    clearTimeout(id);
    removeStyle();
    container.innerHTML = '';
  };
}

/**
 * Glowing burst: expanding radial glow from center.
 */
export function runGlowingBurst() {
  clearCurrentAnimation();
  const container = getContainer();
  if (!container) return;

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const maxRadius = Math.max(window.innerWidth, window.innerHeight) * 0.8;

  const el = document.createElement('div');
  el.className = 'burst-circle';
  el.style.cssText = `
    left: ${centerX}px;
    top: ${centerY}px;
    width: 0;
    height: 0;
    transform: translate(-50%, -50%);
    background: radial-gradient(
      circle,
      rgba(124, 58, 237, 0.6) 0%,
      rgba(139, 92, 246, 0.3) 40%,
      rgba(236, 72, 153, 0.1) 70%,
      transparent 100%
    );
    animation: burst-expand ${ANIMATION_DURATION_MS * 0.001}s ease-out forwards;
    --max-radius: ${maxRadius}px;
  `;
  container.appendChild(el);

  const style = document.createElement('style');
  style.textContent = `
    @keyframes burst-expand {
      0% {
        width: 0;
        height: 0;
        margin-left: 0;
        margin-top: 0;
        opacity: 1;
      }
      60% {
        opacity: 0.9;
      }
      100% {
        width: var(--max-radius);
        height: var(--max-radius);
        margin-left: calc(var(--max-radius) / -2);
        margin-top: calc(var(--max-radius) / -2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  const removeStyle = () => style.remove();

  const id = setTimeout(() => {
    clearCurrentAnimation();
    removeStyle();
  }, ANIMATION_DURATION_MS);
  currentTimeouts.push(id);
  currentCleanup = () => {
    clearTimeout(id);
    removeStyle();
    container.innerHTML = '';
  };
}

const ANIMATIONS = [runConfetti, runPartyPopper, runGlowingBurst];

/**
 * Run exactly one randomly chosen animation. Clears any previous animation first.
 */
export function runRandomAnimation() {
  const index = Math.floor(Math.random() * ANIMATIONS.length);
  ANIMATIONS[index]();
}

export { ANIMATIONS };
