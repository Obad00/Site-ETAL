import { format } from './sale';

/** Vrai si le navigateur sait animer et si le visiteur ne demande pas de réduire les mouvements. Posé dans Base.astro. */
export const moving = () => document.documentElement.classList.contains('motion') && !matchMedia('(prefers-reduced-motion: reduce)').matches;

const running = new WeakMap<Element, number>(), safety = new WeakMap<Element, number>();

/** Fait défiler un montant jusqu'à sa valeur exacte. */
export function roll(element: Element, to: number, duration = 450) {
  cancelAnimationFrame(running.get(element) ?? 0);
  clearTimeout(safety.get(element));
  const from = Number(element.textContent!.replace(/\D/g, ''));
  if (!moving() || from === to) { element.textContent = format(to); return; }
  let start = 0;
  const step = (now: number) => {
    start ||= now;
    const t = Math.min(1, (now - start) / duration);
    element.textContent = format(t === 1 ? to : from + (to - from) * (1 - (1 - t) ** 3));
    if (t < 1) running.set(element, requestAnimationFrame(step));
  };
  running.set(element, requestAnimationFrame(step));
  // Sécurité : le montant exact s'affiche même si les animations sont bloquées.
  safety.set(element, window.setTimeout(() => {
    cancelAnimationFrame(running.get(element) ?? 0);
    element.textContent = format(to);
  }, duration + 300));
}

/** Prévient une seule fois, quand la part demandée de l'élément est à l'écran. */
export function whenSeen(element: Element, share: number, run: () => void) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    run();
  }, { threshold: share });
  observer.observe(element);
}
