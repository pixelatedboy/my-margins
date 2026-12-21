<script lang="ts">
  import './database.css';
  export let active=true;
  export let count=3;
</script>
<span class="dots" class:paused={!active} aria-label="Loading">{#each Array.from({length:count}) as _,i}<i style={`--i:${i}`}></i>{/each}</span>
<style>
.dots{display:inline-flex;align-items:center;gap:.25rem}.dots i{width:.35rem;height:.35rem;border-radius:50%;background:var(--accent);animation:pulse 900ms ease-in-out infinite;animation-delay:calc(var(--i)*150ms)}.dots.paused i{animation-play-state:paused}@keyframes pulse{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}@media(prefers-reduced-motion:reduce){.dots i{animation:none}}
</style>
