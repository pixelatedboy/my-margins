<script lang="ts">
  import './database.css';
  import { appear, bump, enter, leave, shift } from './motion';
  import type { Locale, RecordEntry } from './types';
  import { translations } from './types';
  import { appendRecord, compactRecords, makeSegments } from './database';
  export let lang: Locale = 'fa';
  const t = translations[lang];
  let records: RecordEntry[] = [
    { id: 1, key: '1', value: 'Alice' }, { id: 2, key: '2', value: 'Bob' },
    { id: 3, key: '1', value: 'Alicia' }, { id: 4, key: '3', value: '', deleted: true },
    { id: 5, key: '4', value: 'David' }, { id: 6, key: '2', value: '', deleted: true },
  ];
  let compacted = false;
  $: segments = makeSegments(records, 3);
  $: result = compactRecords(records);
  function compact() { records = result; compacted = true; }
  function add() { records = appendRecord(records, String(5 + records.length), 'New record'); compacted = false; }
  function reset() { records = [{id:1,key:'1',value:'Alice'},{id:2,key:'2',value:'Bob'},{id:3,key:'1',value:'Alicia'},{id:4,key:'3',value:'',deleted:true},{id:5,key:'4',value:'David'},{id:6,key:'2',value:'',deleted:true}]; compacted=false; }
</script>
<div class="compact-demo" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <div class="compact-head"><div><span class="db-kicker">{lang === 'fa' ? 'مدیریت قطعه‌ها' : 'SEGMENT MANAGEMENT'}</span><h4>{lang === 'fa' ? 'Segment و Compaction' : 'Segments & compaction'}</h4></div><span>{#key records.length}<span class="db-bump" in:bump>{records.length}</span>{/key} {lang === 'fa' ? 'رکورد' : 'records'}</span></div>
  <div class="segments">
    {#each segments as segment (segment.id)}
      <section in:enter animate:shift><header>{t.segment} {segment.id} {#if segment.sealed}<small>sealed</small>{:else}<small>{lang === 'fa' ? 'فعال' : 'active'}</small>{/if}</header>
        {#each segment.records as r (r.id)}<div in:enter out:leave animate:shift class:dead={r.deleted}><code>{r.key}</code><span>{r.deleted ? '† tombstone' : r.value}</span></div>{/each}
      </section>
    {/each}
  </div>
  {#if compacted}<p class="result" in:enter>{lang === 'fa' ? 'فشرده‌سازی انجام شد؛ فقط آخرین نسخه هر کلید باقی مانده است.' : 'Compaction complete. Only the latest value for each key remains.'}</p>{/if}
  <div class="compact-actions"><button on:click={add}>{t.add}</button><button class="primary" on:click={compact}>{t.compact}</button><button class="quiet" on:click={reset}>{t.reset}</button></div>
  <p class="hint">{lang === 'fa' ? 'رکوردهای قدیمی و نشانگرهای حذف‌شده هنگام فشرده‌سازی کنار گذاشته می‌شوند.' : 'Stale values and tombstones are discarded during compaction.'}</p>
</div>
<style>
.compact-demo{color:var(--fg);border-block:1px solid var(--border);padding:1rem 0}.compact-head{display:flex;justify-content:space-between;align-items:center}.compact-head h4{margin:.15rem 0}.compact-head>span,.hint{color:var(--fg-muted);font-size:.75rem}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.segments{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.6rem;margin:1rem 0}.segments section{border:1px solid var(--border);border-radius:var(--radius-xs);overflow:hidden}.segments header{display:flex;justify-content:space-between;padding:.45rem .6rem;background:var(--muted);font-size:.75rem;font-weight:650}.segments header small{font-weight:400;color:var(--fg-muted)}.segments section>div{display:flex;gap:.6rem;padding:.45rem .6rem;border-top:1px solid var(--border);font-size:.75rem}.segments code{color:var(--accent-text)}.segments .dead{opacity:.5;text-decoration:line-through}.compact-actions{display:flex;gap:.4rem;flex-wrap:wrap}.compact-actions button{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.45rem .7rem;font:inherit;font-size:.78rem;cursor:pointer}.compact-actions .primary{background:var(--accent);border-color:var(--accent);color:white}.compact-actions .quiet{background:transparent}.result{font-size:.8rem;color:var(--accent-text)}
</style>
