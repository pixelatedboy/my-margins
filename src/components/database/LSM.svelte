<script lang="ts">
  import './database.css';
  import { appear, bump, enter, leave, shift } from './motion';
  import type { Locale, RecordEntry } from './types';
  import { translations } from './types';
  import { appendRecord, compactRecords } from './database';
  export let lang: Locale = 'fa';
  const t=translations[lang];
  let mem:RecordEntry[]=[{id:1,key:'kiwi',value:'green'},{id:2,key:'mango',value:'yellow'}];
  let disk:RecordEntry[]=[{id:3,key:'apple',value:'red'},{id:4,key:'kiwi',value:'old value'}];
  let key='pear';let value='green';let note='';
  function put(){mem=appendRecord(mem,key,value);note=lang==='fa'?'رکورد در Memtable قرار گرفت.':'Record added to the Memtable.';}
  function flush(){disk=compactRecords([...disk,...mem]);mem=[];note=lang==='fa'?'Memtable روی دیسک Flush شد.':'Memtable flushed to disk.';}
  function reset(){mem=[{id:1,key:'kiwi',value:'green'},{id:2,key:'mango',value:'yellow'}];disk=[{id:3,key:'apple',value:'red'},{id:4,key:'kiwi',value:'old value'}];note='';}
</script>
<div class="lsm-demo" dir={lang==='fa'?'rtl':'ltr'}>
  <div class="lsm-head"><span class="db-kicker">LSM TREE</span><span>{lang==='fa'?'ساختار ساده‌شده':'SIMPLIFIED MODEL'}</span></div>
  <p>{lang==='fa'?'نوشتن ابتدا در حافظه انجام می‌شود. بعداً داده‌ها به شکل مرتب‌شده به دیسک منتقل می‌شوند.':'Writes land in memory first, then are flushed to disk as sorted files.'}</p>
  <div class="lsm-layers">
    <section class="mem"><header>{t.memory} · Memtable</header>{#each mem as r (r.id)}<div in:enter out:leave animate:shift><code>{r.key}</code><span>{r.value}</span></div>{:else}<small in:appear>{t.empty}</small>{/each}</section>
    <div class="flush-arrow">↓ <span>Flush</span></div>
    <section class="disk"><header>{t.disk} · SSTable</header>{#each disk as r (r.key)}<div in:enter animate:shift><code>{r.key}</code>{#key r.value}<span class="db-bump" in:bump>{r.value}</span>{/key}</div>{/each}</section>
  </div>
  <div class="lsm-controls"><label><span>{t.key}</span><input bind:value={key}/></label><label><span>{t.value}</span><input bind:value={value}/></label><div><button on:click={put}>{t.add}</button><button class="primary" disabled={!mem.length} on:click={flush}>{t.flush}</button><button class="quiet" on:click={reset}>{t.reset}</button></div></div>
  {#if note}{#key note}<p class="note" in:enter>{note}</p>{/key}{/if}
</div>
<style>
.lsm-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.lsm-head{display:flex;justify-content:space-between;font-size:.68rem;color:var(--fg-muted)}.db-kicker{font-weight:800;color:var(--accent-text);letter-spacing:.08em}.lsm-demo>p{font-size:.8rem;color:var(--fg-muted)}.lsm-layers{max-width:34rem;margin:1rem auto}.lsm-layers section{border:1px solid var(--border);border-radius:var(--radius-xs);overflow:hidden}.lsm-layers header{padding:.5rem .7rem;background:var(--muted);font-size:.78rem;font-weight:700}.lsm-layers section>div{display:flex;justify-content:space-between;padding:.4rem .7rem;border-top:1px solid var(--border);font-size:.75rem}.lsm-layers code{color:var(--accent-text)}.lsm-layers small{display:block;padding:.5rem;color:var(--fg-muted)}.mem{border-color:var(--accent)!important}.flush-arrow{text-align:center;color:var(--accent-text);padding:.4rem;font-size:1.1rem}.flush-arrow span{font-size:.7rem}.lsm-controls{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}.lsm-controls label{display:grid;gap:.2rem;font-size:.72rem;color:var(--fg-muted)}.lsm-controls input{min-width:0;border:1px solid var(--border);border-radius:var(--radius-xs);padding:.45rem;background:var(--canvas);color:var(--fg);font:inherit}.lsm-controls>div{grid-column:1/-1;display:flex;gap:.4rem;flex-wrap:wrap}.lsm-controls button{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.45rem .7rem;font:inherit;font-size:.78rem;cursor:pointer}.lsm-controls .primary{background:var(--accent);color:white;border-color:var(--accent)}.lsm-controls .quiet{background:transparent}.note{font-size:.8rem;color:var(--accent-text)}
</style>
