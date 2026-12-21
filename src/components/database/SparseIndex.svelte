<script lang="ts">
  import './database.css';
  import { enter } from './motion';
  import type { Locale } from './types';
  export let lang: Locale = 'fa';
  const fa = lang === 'fa';
  const rows = ['amber','birch','cedar','dahlia','elm','fir','ginkgo','hazel','iris'];
  const anchors = rows.filter((_,i)=>i%3===0);
  let query='fir'; let active=-1;
  function find(){active=rows.findIndex(x=>x===query.trim().toLowerCase());}
</script>
<div class="sparse-demo" dir={fa?'rtl':'ltr'}>
  <span class="db-kicker">{fa?'شاخص خلوت':'SPARSE INDEX'}</span>
  <p>{fa?'فقط هر سه رکورد یک‌بار در شاخص ثبت شده‌اند. جست‌وجو از نزدیک‌ترین نقطه راهنما شروع می‌شود.':'Only every third key is stored in the index. Lookup starts at the nearest landmark.'}</p>
  <div class="sparse-index"><strong>{fa?'نقاط راهنما':'INDEX LANDMARKS'}</strong>{#each anchors as a}<span>{a}</span>{/each}</div>
  <div class="sparse-input"><input bind:value={query} aria-label={fa?'کلید':'Key'}/><button on:click={find}>{fa?'پیدا کن':'Find'}</button></div>
  <div class="sparse-rows">{#each rows as row,i}<div class:hit={active===i} class:anchor={anchors.includes(row)}><small>{i}</small><code>{row}</code>{#if anchors.includes(row)}<em>{fa?'در شاخص':'indexed'}</em>{:else}<em>{fa?'در محدوده':'scan range'}</em>{/if}</div>{/each}</div>
  {#if active>=0}<p class="result" in:enter>{fa?'کلید در موقعیت':'Found at position'} {active}. {anchors.includes(rows[active])?(fa?'مستقیماً از شاخص.':'Direct index lookup.'):(fa?'پس از جست‌وجوی محدود در بازه.':'After scanning a small range.')}</p>{:else if query}<p class="result">{fa?'برای اجرای جست‌وجو دکمه را بزن.':'Run the lookup to inspect the search range.'}</p>{/if}
</div>
<style>
.sparse-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.sparse-demo>p{font-size:.8rem;color:var(--fg-muted)}.sparse-index{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap;padding:.65rem 0}.sparse-index strong{font-size:.7rem;margin-inline-end:.4rem}.sparse-index span{padding:.3rem .5rem;background:var(--accent-muted);border:1px solid var(--accent);border-radius:var(--radius-xs);font: .72rem ui-monospace,monospace}.sparse-input{display:flex;gap:.4rem;margin:.5rem 0}.sparse-input input{flex:1;min-width:0;border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--canvas);color:var(--fg);padding:.45rem;font:inherit}.sparse-input button{border:0;border-radius:var(--radius-xs);background:var(--accent);color:white;padding:.4rem .7rem;font:inherit;font-size:.8rem}.sparse-rows>div{display:flex;gap:.7rem;align-items:center;padding:.4rem .3rem;border-top:1px solid var(--border);font-size:.75rem}.sparse-rows>div.hit{background:var(--accent-muted)}.sparse-rows small,.sparse-rows em{color:var(--fg-muted)}.sparse-rows code{flex:1}.sparse-rows em{font-size:.65rem;font-style:normal}.result{color:var(--accent-text)!important}
</style>
