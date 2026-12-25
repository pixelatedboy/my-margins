// یک نمونه‌ی سراسری از Audio که در DOM نیست، پس با جابه‌جایی صفحه‌ها (ClientRouter) قطع نمی‌شود.
// وضعیت در sessionStorage می‌ماند تا بعد از رفرش کامل (مثلا تغییر زبان) هم ادامه پیدا کند.

interface Track {
  src: string;
  title: string;
  artist: string;
  cover: string;
}

const STORAGE_KEY = 'margins-music';
const audio = new Audio();
audio.preload = 'metadata';
let track: Track | null = null;

const resolve = (src: string) => new URL(src, location.href).href;

function save() {
  if (!track) return;
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...track, time: audio.currentTime, playing: !audio.paused }),
    );
  } catch {}
}

const format = (seconds: number) => {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
};

// همه‌ی کنترل‌ها و کارت‌های صفحه را با وضعیت پلیر هماهنگ می‌کند.
function render() {
  const playing = !!track && !audio.paused;

  document.querySelectorAll<HTMLElement>('[data-music-card]').forEach((card) => {
    const active = playing && resolve(card.dataset.src!) === track!.src;
    card.toggleAttribute('data-playing', active);
    const button = card.querySelector('[data-music-action="card"]');
    button?.setAttribute('aria-pressed', String(active));
  });

  const player = document.getElementById('music-control');
  if (!player) return;

  player.hidden = !track;
  player.toggleAttribute('data-playing', playing);
  if (!track) return;

  player.querySelector('[data-music-title]')!.textContent = track.title;
  player.querySelector('[data-music-artist]')!.textContent = track.artist;
  player.querySelector('[data-music-time]')!.textContent =
    `${format(audio.currentTime)} / ${format(audio.duration)}`;

  const cover = player.querySelector<HTMLImageElement>('[data-music-cover]')!;
  cover.hidden = !track.cover;
  // فقط وقتی کاور عوض شده src را ست می‌کنیم (render با هر timeupdate اجرا می‌شود).
  if (track.cover && cover.getAttribute('src') !== track.cover) cover.src = track.cover;

  const seek = player.querySelector<HTMLInputElement>('[data-music-seek]')!;
  seek.value = String(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
}

const play = () => audio.play().catch(render);

function load(next: Track, time = 0) {
  track = next;
  audio.src = next.src;
  audio.currentTime = time;
}

function setPanel(open: boolean) {
  const panel = document.getElementById('music-panel');
  if (!panel) return;
  panel.hidden = !open;
  document.getElementById('music-toggle')?.setAttribute('aria-expanded', String(open));
}

function close() {
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  track = null;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {}
  setPanel(false);
  render();
}

// ===== Event Delegation =====

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest<HTMLElement>('[data-music-action]');
  if (!button) return;

  switch (button.dataset.musicAction) {
    case 'card': {
      const card = button.closest<HTMLElement>('[data-music-card]')!;
      const src = resolve(card.dataset.src!);
      if (track?.src !== src) {
        load({ src, title: card.dataset.title!, artist: card.dataset.artist ?? '', cover: card.dataset.cover ?? '' });
        play();
      } else if (audio.paused) play();
      else audio.pause();
      break;
    }
    case 'toggle':
      if (audio.paused) play();
      else audio.pause();
      break;
    case 'panel':
      setPanel(!!document.getElementById('music-panel')?.hidden);
      break;
    case 'close':
      close();
      break;
  }
});

document.addEventListener('input', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.matches('[data-music-seek]')) return;
  if (audio.duration) audio.currentTime = (Number(input.value) / 100) * audio.duration;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setPanel(false);
});

for (const name of ['play', 'pause', 'timeupdate', 'seeked']) {
  audio.addEventListener(name, () => {
    save();
    render();
  });
}
audio.addEventListener('loadedmetadata', render);
audio.addEventListener('ended', render);

window.addEventListener('pagehide', save);
document.addEventListener('astro:page-load', render);

// ===== بازیابی بعد از رفرش کامل =====

try {
  const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
  if (saved?.src) {
    load({ src: saved.src, title: saved.title, artist: saved.artist, cover: saved.cover ?? '' }, saved.time || 0);
    // ممکن است مرورگر پخش خودکار را مسدود کند؛ در آن صورت پلیر متوقف نمایش داده می‌شود.
    if (saved.playing) play();
  }
} catch {}

render();
