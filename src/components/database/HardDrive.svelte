<script lang="ts">
  import './database.css';
  import { bump } from './motion';
  export let lang:'fa'|'en'='fa';
  let selected=2;
  const fa=lang==='fa';
</script>
<div class="drive-demo" dir={fa?'rtl':'ltr'}>
  <span class="db-kicker">{fa?'نمای دیسک':'DISK VIEW'}</span>
  <p>{fa?'یک بلوک را انتخاب کن تا محل تقریبی داده روی دیسک مشخص شود.':'Select a block to inspect a simplified disk layout.'}</p>
  <div class="drive-grid">{#each Array.from({length:24},(_,i)=>i) as n}<button class:selected={selected===n} on:click={()=>selected=n} aria-label={`Block ${n}`}>{n.toString(16).padStart(2,'0')}</button>{/each}</div>
  <p class="drive-status">{fa?'بلوک انتخاب‌شده: ':'Selected block: '}{#key selected}<span class="db-bump" in:bump>{selected.toString(16).padStart(2,'0')}</span>{/key}</p>
</div>
<style>
.drive-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.drive-demo>p{font-size:.8rem;color:var(--fg-muted)}.drive-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:.3rem}.drive-grid button{padding:.55rem .2rem;border:1px solid var(--border);border-radius:4px;background:var(--muted);color:var(--fg-muted);font: .7rem ui-monospace,monospace;cursor:pointer}.drive-grid button.selected{border-color:var(--accent);background:var(--accent-muted);color:var(--fg)}.drive-status{color:var(--accent-text)!important}
</style>
