<script lang="ts">
  import './database.css';
  import { appear, enter, shift } from './motion';
  import type { Locale, RecordEntry } from './types';
  import { translations } from './types';
  import { buildIndex } from './database';
  export let lang: Locale = 'fa';
  const t = translations[lang];
  let records: RecordEntry[] = [{id:1,key:'alice',value:'Berlin'},{id:2,key:'bob',value:'Oslo'},{id:3,key:'cara',value:'Tokyo'},{id:4,key:'dave',value:'Lima'}];
  let built = false;
  $: index = buildIndex(records);
  function add() { records = [...records, {id:records.length+1,key:'erin',value:'Paris'}]; built=false; }
</script>
<div class="index-demo" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <div class="index-head"><span class="db-kicker">{lang === 'fa' ? 'ساخت شاخص' : 'INDEX BUILDER'}</span><button on:click={() => built = !built}>{built ? (lang === 'fa' ? 'پنهان‌کردن شاخص' : 'Hide index') : (lang === 'fa' ? 'ساخت Index' : 'Build index')}</button></div>
  <div class="index-columns">
    <section><h4>{t.file}</h4>{#each records as r,i (r.id)}<div in:enter animate:shift class="index-row"><small>{i}</small><code>{r.key}</code><span>{r.value}</span></div>{/each}</section>
    <section><h4>{t.index}</h4>{#if built}{#each index as item, i (item.key)}<div in:enter|global={{ delay: i * 40 }} animate:shift class="index-row"><code>{item.key}</code><span>{t.offset}: {item.offset}</span></div>{/each}{:else}<p in:appear>{lang === 'fa' ? 'شاخص هنوز ساخته نشده.' : 'The index has not been built yet.'}</p>{/if}</section>
  </div>
  <button class="secondary" on:click={add}>{lang === 'fa' ? 'افزودن یک رکورد' : 'Append a record'}</button>
  <p>{lang === 'fa' ? 'شاخص، کلید را به محل رکورد در فایل وصل می‌کند.' : 'The index maps each key to its record location in the file.'}</p>
</div>
<style>
.index-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.index-head{display:flex;justify-content:space-between;align-items:center}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.index-head button,.secondary{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.45rem .7rem;font:inherit;font-size:.78rem;cursor:pointer}.index-columns{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin:1rem 0}.index-columns section{min-width:0}.index-columns h4{font-size:.8rem;margin:0 0 .4rem}.index-row{display:flex;gap:.5rem;align-items:center;padding:.45rem .35rem;border-top:1px solid var(--border);font-size:.72rem}.index-row small,.index-row span{color:var(--fg-muted)}.index-row span{margin-inline-start:auto}.index-row code{color:var(--accent-text)}.index-columns p,.index-demo>p{font-size:.75rem;color:var(--fg-muted)}@media(max-width:480px){.index-columns{grid-template-columns:1fr}}
</style>
