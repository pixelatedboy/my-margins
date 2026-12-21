<script lang="ts">
  import './database.css';
  import { enter } from './motion';
  import type { Locale } from './types';
  import { translations } from './types';
  export let lang: Locale = 'fa';
  const t = translations[lang];
  const rows = [{key:'alice',value:'Berlin',offset:0},{key:'bob',value:'Oslo',offset:1},{key:'cara',value:'Tokyo',offset:2},{key:'dave',value:'Lima',offset:3}];
  let query = 'cara';
  let found = false;
  let steps: number[] = [];
  function search() { steps=[]; found=false; const i=rows.findIndex(r=>r.key===query.trim()); if(i>=0){steps=[i];found=true;} }
</script>
<div class="search-demo" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <span class="db-kicker">{lang === 'fa' ? 'جست‌وجو با شاخص' : 'INDEX LOOKUP'}</span>
  <div class="search-input"><input bind:value={query} aria-label={t.key}/><button on:click={search}>{t.get}</button></div>
  <div class="search-map">
    <section><strong>{t.index}</strong>{#each rows as row,i}<div class:hit={steps.includes(i)}><code>{row.key}</code><span>→ {row.offset}</span></div>{/each}</section>
    <span class="map-arrow">⇢</span>
    <section><strong>{t.file}</strong>{#each rows as row,i}<div class:hit={steps.includes(i)}><small>{row.offset}</small><span>{row.key}: {row.value}</span></div>{/each}</section>
  </div>
  {#if steps.length}<p class="result" in:enter>{found ? `${t.found}: ${rows[steps[0]].value}` : t.missing} · {t.comparisons}: {steps.length}</p>{/if}
</div>
<style>
.search-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.search-input{display:flex;gap:.4rem;margin:.7rem 0}.search-input input{flex:1;min-width:0;border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--canvas);color:var(--fg);padding:.5rem;font:inherit}.search-input button{border:0;border-radius:var(--radius-xs);background:var(--accent);color:white;padding:.45rem .8rem;font:inherit;font-size:.8rem}.search-map{display:grid;grid-template-columns:1fr auto 1fr;gap:.5rem;align-items:center}.search-map section{min-width:0}.search-map strong{font-size:.78rem}.search-map section div{display:flex;justify-content:space-between;gap:.3rem;border-top:1px solid var(--border);padding:.4rem .2rem;font-size:.7rem}.search-map section div.hit{background:var(--accent-muted)}.search-map code,.search-map small{color:var(--accent-text)}.search-map span{overflow-wrap:anywhere}.map-arrow{color:var(--accent-text)}.result{font-size:.8rem;color:var(--accent-text)}
</style>
