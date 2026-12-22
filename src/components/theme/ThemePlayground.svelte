<script lang="ts">
  import { onMount } from 'svelte';
  import { slide } from 'svelte/transition';
  import type { Dictionary } from '../../i18n/ui';
  import { format, pluralize } from '../../i18n/format';

  // Provided by BaseLayout for the current language.
  export let dir: 'rtl' | 'ltr' = 'rtl';
  export let t: Dictionary['theme'];

  type ThemePreset = {
    id: string;
    h: number;
    c: number;
    l: number;
  };

  const STORAGE_KEY = 'margins-theme';

  const presets: ThemePreset[] = [
    { id: 'violet', h: 285, c: 0.16, l: 0.62 },
    { id: 'ocean', h: 225, c: 0.16, l: 0.62 },
    { id: 'teal', h: 185, c: 0.14, l: 0.62 },
    { id: 'forest', h: 150, c: 0.15, l: 0.58 },
    { id: 'amber', h: 75, c: 0.17, l: 0.72 },
    { id: 'rose', h: 15, c: 0.17, l: 0.64 },
    { id: 'graphite', h: 260, c: 0.01, l: 0.3 },
  ];

  const presetName = (id: string) => t.presetNames[id] ?? id;

  let isOpen = false;
  let isPresetsOpen = false;
  let hue = 260;
  let chroma = 0.01;
  let lightness = 0.36;
  let activePreset = 'graphite';

  $: accentColor = `oklch(${lightness} ${chroma} ${hue})`;

  function applyTheme(save = true) {
    const root = document.documentElement;
    root.style.setProperty('--seed-recipe-h', String(hue));
    root.style.setProperty('--seed-recipe-c', String(chroma));
    root.style.setProperty('--seed-recipe-l', String(lightness));

    if (save) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          version: 1,
          preset: activePreset,
          h: hue,
          c: chroma,
          l: lightness,
        }));
      } catch {
        // The theme still works for the current page if storage is unavailable.
      }
    }
  }

  function selectPreset(preset: ThemePreset) {
    activePreset = preset.id;
    hue = preset.h;
    chroma = preset.c;
    lightness = preset.l;
    applyTheme();
  }

  function updateCustomTheme() {
    activePreset = 'custom';
    applyTheme();
  }

  // Read the range value explicitly so the saved values are never one input event behind.
  function updateHue(event: Event) {
    hue = Number((event.currentTarget as HTMLInputElement).value);
    updateCustomTheme();
  }

  function updateChroma(event: Event) {
    chroma = Number((event.currentTarget as HTMLInputElement).value);
    updateCustomTheme();
  }

  function updateLightness(event: Event) {
    lightness = Number((event.currentTarget as HTMLInputElement).value);
    updateCustomTheme();
  }

  function resetTheme() {
    selectPreset(presets.find((preset) => preset.id === 'graphite') ?? presets[0]);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') isOpen = false;
  }

  onMount(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (
          parsed?.version === 1 &&
          Number.isFinite(parsed.h) && parsed.h >= 0 && parsed.h <= 360 &&
          Number.isFinite(parsed.c) && parsed.c >= 0 && parsed.c <= 0.4 &&
          Number.isFinite(parsed.l) && parsed.l >= 0.2 && parsed.l <= 0.9
        ) {
          hue = parsed.h;
          chroma = parsed.c;
          lightness = parsed.l;
          activePreset = typeof parsed.preset === 'string' ? parsed.preset : 'custom';
          applyTheme(false);
        }
      }
    } catch {
      // Ignore malformed or unavailable local storage.
    }
  });
</script>

<svelte:window on:keydown={handleKeydown} />

<div class="theme-tool relative z-20">
  <button
    type="button"
    class:active={isOpen}
    class="cursor-pointer dock-control grid h-10 w-10 place-items-center rounded-base"
    aria-label={t.toggleAria}
    aria-expanded={isOpen}
    aria-controls="theme-playground-panel"
    title={t.toggleTitle}
    on:click={() => (isOpen = !isOpen)}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-[18px] w-[18px]" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3c0-4.7-4-8.5-9-8.5Z" />
      <circle cx="7.5" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="11" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  </button>

  {#if isOpen}
    <section
      id="theme-playground-panel"
      {dir}
      class:ltr={dir === 'ltr'}
      class="theme-panel absolute bottom-[calc(100%+0.85rem)] left-1/2 w-[min(calc(100vw-2rem),21rem)] -translate-x-1/2 rounded-xl border p-4 shadow-2xl"
      aria-label={t.panelAria}
    >
      <div class="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 class="text-sm font-bold text-fg">{t.heading}</h2>
          <p class="mt-0.5 text-xs text-fg-muted">{t.subheading}</p>
        </div>
        <button type="button" class="close-button grid h-8 w-8 shrink-0 place-items-center rounded-lg text-fg-muted" aria-label={t.close} on:click={() => (isOpen = false)}>
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12" /></svg>
        </button>
      </div>

      <div class="mb-4">
        <button
          type="button"
          class="preset-disclosure flex w-full items-center justify-between rounded-lg py-2 text-start transition-colors"
          aria-expanded={isPresetsOpen}
          aria-controls="theme-preset-list"
          on:click={() => (isPresetsOpen = !isPresetsOpen)}
        >
          <span class="flex items-center gap-2">
            <span class="text-xs font-semibold text-fg">{t.presets}</span>
            <span class="text-[11px] text-fg-muted">{pluralize(presets.length, t.palettesOne, t.palettesOther)}</span>
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class:rotated={isPresetsOpen}
            class="preset-chevron h-4 w-4 text-fg-muted"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {#if isPresetsOpen}
          <div id="theme-preset-list" class="grid grid-cols-4 gap-2 pt-2" transition:slide={{ duration: 220 }}>
            {#each presets as preset}
              <button
                type="button"
                class="preset-button flex flex-col items-center gap-1.5 rounded-lg p-2"
                class:selected={activePreset === preset.id}
                aria-pressed={activePreset === preset.id}
                aria-label={format(t.selectTheme, { name: presetName(preset.id) })}
                on:click={() => selectPreset(preset)}
              >
                <span class="preset-swatch" style={`--swatch: oklch(${preset.l} ${preset.c} ${preset.h})`}></span>
                <span class="text-[11px] text-fg-muted">{presetName(preset.id)}</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <div class="mb-4 border-t border-border pt-3">
        <div class="mb-3 flex items-center justify-between">
          <span class="text-xs font-semibold text-fg">{t.custom}</span>
          <span class="h-6 w-6 rounded-full border border-border" style={`background: ${accentColor}`} aria-label={t.preview}></span>
        </div>

        <label class="control-label" for="theme-hue"><span>{t.hue}</span><output>{Math.round(hue)}°</output></label>
        <input id="theme-hue" class="theme-range hue-range" type="range" min="0" max="360" step="1" value={hue} on:input={updateHue} />

        <label class="control-label mt-3" for="theme-chroma"><span>{t.chroma}</span><output>{Math.round(chroma * 100)}{t.percent}</output></label>
        <input id="theme-chroma" class="theme-range" type="range" min="0" max="0.25" step="0.005" value={chroma} on:input={updateChroma} />

        <label class="control-label mt-3" for="theme-lightness"><span>{t.lightness}</span><output>{Math.round(lightness * 100)}{t.percent}</output></label>
        <input id="theme-lightness" class="theme-range" type="range" min="0.35" max="0.82" step="0.01" value={lightness} on:input={updateLightness} />
      </div>

      <div class="flex items-center justify-between border-t border-border pt-3">
        <span class="text-[11px] text-fg-muted">{t.autosave}</span>
        <button type="button" class="reset-button rounded-lg px-2.5 py-1.5 text-xs font-medium" on:click={resetTheme}>{t.reset}</button>
      </div>
    </section>
  {/if}
</div>

<style>
  .theme-panel {
    color: var(--fg);
    border-color: var(--border);
    background: color-mix(in srgb, var(--canvas) 94%, transparent);
    -webkit-backdrop-filter: blur(var(--glass));
    backdrop-filter: blur(var(--glass));
    animation: panel-in 160ms ease-out;
  }

  .preset-disclosure:hover {
    background: var(--hover);
  }
  .preset-chevron {
    transition: transform 160ms ease;
  }
  .preset-chevron.rotated {
    transform: rotate(180deg);
  }

  .preset-button {
    min-width: 0;
    border: 1px solid transparent;
    transition: background-color 140ms ease, border-color 140ms ease;
  }
  .preset-button:hover,
  .preset-button:focus-visible,
  .preset-button.selected {
    background: var(--hover);
    color: var(--fg);
  }
  .preset-button:hover .text-fg-muted,
  .preset-button:focus-visible .text-fg-muted {
    color: var(--fg);
  }
  .preset-button:focus-visible,
  .close-button:focus-visible,
  .reset-button:focus-visible {
    outline: 2px solid var(--accent-text);
    outline-offset: 2px;
  }
  .preset-button.selected {
    border-color: var(--accent);
  }
  .preset-swatch {
    width: 1.55rem;
    height: 1.55rem;
    border-radius: 999px;
    background: var(--swatch);
    box-shadow: inset 0 0 0 1px rgb(0 0 0 / 8%);
  }

  .control-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.35rem;
    color: var(--fg-muted);
    font-size: 0.72rem;
  }
  .control-label output {
    color: var(--fg);
    font-variant-numeric: tabular-nums;
  }
  .theme-range {
    display: block;
    width: 100%;
    height: 0.45rem;
    border-radius: 999px;
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
    background: linear-gradient(to left, var(--accent), var(--muted));
    accent-color: var(--accent);
  }
  .hue-range {
    background: linear-gradient(to left, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }
  /* Range inputs start on the left in LTR, so the gradients run the other way. */
  .theme-panel.ltr .theme-range {
    background: linear-gradient(to right, var(--accent), var(--muted));
  }
  .theme-panel.ltr .hue-range {
    background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }
  .theme-range::-webkit-slider-thumb {
    width: 0.9rem;
    height: 0.9rem;
    border: 2px solid var(--canvas);
    border-radius: 50%;
    appearance: none;
    -webkit-appearance: none;
    background: var(--fg);
    box-shadow: 0 0 0 1px var(--border-strong);
  }
  .theme-range::-moz-range-thumb {
    width: 0.7rem;
    height: 0.7rem;
    border: 2px solid var(--canvas);
    border-radius: 50%;
    background: var(--fg);
    box-shadow: 0 0 0 1px var(--border-strong);
  }
  .close-button:hover,
  .reset-button:hover {
    background: var(--hover);
    color: var(--fg);
  }
  @keyframes panel-in {
    from { opacity: 0; transform: translate(-50%, 6px) scale(0.98); }
    to { opacity: 1; transform: translate(-50%, 0) scale(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .theme-panel { animation: none; }
  }
</style>
