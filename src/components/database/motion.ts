// Shared, deliberately small motion presets. All durations become 0 when the user prefers reduced motion.
import { fade, fly, scale } from 'svelte/transition';
import { flip } from 'svelte/animate';
import { cubicOut } from 'svelte/easing';

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const ms = (n: number) => (reduced() ? 0 : n);

/** A new row or message settles in from slightly above. */
export const enter = (node: Element, { delay = 0 } = {}) => fly(node, { y: -6, duration: ms(220), delay: ms(delay), easing: cubicOut });
/** A removed row fades and shrinks a little. */
export const leave = (node: Element) => scale(node, { start: 0.97, duration: ms(160), easing: cubicOut });
/** A whole panel cross-fades in. */
export const appear = (node: Element) => fade(node, { duration: ms(200) });
/** A changed number or value gives one small bump. */
export const bump = (_node: Element) => ({ duration: ms(260), easing: cubicOut, css: (t: number, u: number) => `transform: scale(${1 + 0.18 * u}); opacity: ${0.35 + 0.65 * t}` });
/** Remaining rows glide to their new place. */
export const shift = (node: Element, rects: { from: DOMRect; to: DOMRect }) => flip(node, rects, { duration: ms(220), easing: cubicOut });
