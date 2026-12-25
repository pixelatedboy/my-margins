export function updateBlurZones() {
  const header = document.querySelector('header');
  const dock = document.querySelector('.dock-shell');

  if (header) {
    const rect = header.getBoundingClientRect();
    // rect.top = header's offset from viewport top (sticky offset),
    // rect.height = header's own rendered height (grows with mobile panel open)
    const height = rect.top + rect.height;

    document.documentElement.style.setProperty(
      '--top-blur-height',
      `${height}px`
    );
  }

  if (dock) {
    const rect = dock.getBoundingClientRect();
    const height = window.innerHeight - rect.top;

    document.documentElement.style.setProperty(
      '--bottom-blur-height',
      `${height}px`
    );
  }
}

window.addEventListener('resize', updateBlurZones);
document.addEventListener('astro:page-load', updateBlurZones);
updateBlurZones();
