<script lang="ts">
  import './database.css';
  import { appear, bump, enter, leave, shift } from './motion';
  import type { Locale, RecordEntry } from './types';
  import { translations } from './types';
  import { appendRecord, searchRecords } from './database';
  export let lang: Locale = 'fa';
  export let mutable = false;
  export let initial: RecordEntry[] = [
    { id: 1, key: '1', value: 'Hello world' },
    { id: 2, key: '18', value: 'Good morning' },
  ];
  const t = translations[lang];
  let records = initial.map(r => ({ ...r }));
  let key = '7';
  let value = 'Nice to meet you';
  let message = '';
  let trace: number[] = [];
  let mode: 'add' | 'update' | 'get' | 'delete' = 'add';

  function run(action = mode) {
    const k = key.trim();
    if (!k) return;
    if (action === 'add' || (action === 'update' && !mutable)) {
      records = appendRecord(records, k, value);
      message = lang === 'fa' ? 'رکورد به انتهای فایل اضافه شد.' : 'Record appended to the file.';
    } else if (action === 'update') {
      const result = searchRecords(records, k);
      trace = result.steps;
      const i = records.findIndex(r => r.key === k);
      if (i < 0) message = t.missing;
      else { records = records.map((r, n) => n === i ? { ...r, value } : r); message = lang === 'fa' ? 'مقدار رکورد تغییر کرد.' : 'Record updated in place.'; }
    } else if (action === 'delete') {
      if (mutable) {
        records = records.filter(r => r.key !== k);
        message = lang === 'fa' ? 'رکورد از فایل حذف شد.' : 'Record removed from the file.';
      } else {
        records = appendRecord(records, k, 'null', true);
        message = lang === 'fa' ? 'نشانگر حذف به انتهای فایل اضافه شد.' : 'A tombstone was appended.';
      }
    } else {
      const result = searchRecords(records, k);
      trace = result.steps;
      message = result.found ? `${t.found}: ${result.value}` : t.missing;
    }
  }
  function reset() { records = initial.map(r => ({ ...r })); message = ''; trace = []; }
</script>

<div class="db-widget" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <div class="db-widget__top">
    <div><span class="db-kicker">{mutable ? (lang === 'fa' ? 'فایل قابل‌تغییر' : 'MUTABLE FILE') : (lang === 'fa' ? 'فایل فقط‌افزودنی' : 'APPEND-ONLY FILE')}</span><h4>{t.file}</h4></div>
    <span class="db-count">{#key records.length}<span class="db-bump" in:bump>{records.length}</span>{/key} {t.records}</span>
  </div>
  <div class="db-controls">
    <label><span>{t.key}</span><input bind:value={key} aria-label={t.key} /></label>
    <label class="db-value"><span>{t.value}</span><input bind:value={value} aria-label={t.value} /></label>
    <div class="db-actions">
      <button on:click={() => run('add')}>{t.add}</button>
      {#if mutable}<button on:click={() => run('update')}>{t.update}</button>{/if}
      <button on:click={() => run('get')}>{t.get}</button>
      <button class="danger" on:click={() => run('delete')}>{t.delete}</button>
    </div>
  </div>
  <div class="db-records" aria-live="polite">
    {#if records.length === 0}<p class="db-empty">{t.empty}</p>{/if}
    {#each records as record, i (record.id)}
      <div in:enter out:leave animate:shift class="db-record" class:deleted={record.deleted} class:searched={trace.includes(i)}>
        <span class="db-offset">{String(i).padStart(2, '0')}</span>
        <code>{record.key}</code><span class="db-arrow">→</span>
        <span class="db-record__value">{#key record.value}<span class="db-bump" in:bump>{record.deleted ? (lang === 'fa' ? 'نشانگر حذف' : 'TOMBSTONE') : record.value}</span>{/key}</span>
        {#if record.deleted}<span class="db-status">{t.deleted}</span>{/if}
      </div>
    {/each}
  </div>
  {#if message}{#key message}<p class="db-message" aria-live="polite" in:enter>{message}</p>{/key}{/if}
  <div class="db-bottom"><span>{mutable ? (lang === 'fa' ? 'ویرایش و حذف درجا' : 'In-place updates and deletes') : (lang === 'fa' ? 'تغییرات فقط به انتهای فایل اضافه می‌شوند' : 'Changes are appended to the end')}</span><button class="text-button" on:click={reset}>{t.reset}</button></div>
</div>

<style>
  
.db-widget {
  border-block: 1px solid var(--border);
  padding: 1rem 0;
  color: var(--fg);
}

.db-widget__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

h4 {
  margin: .1rem 0 0;
  font-size: 1rem;
}

.db-kicker {
  color: var(--accent-text);
  font-size: .68rem;
  font-weight: 750;
  letter-spacing: .07em;
}

.db-count,
.db-bottom {
  color: var(--fg-muted);
  font-size: .75rem;
}

.db-controls {
  display: grid;
  grid-template-columns: 5rem minmax(0, 1fr);
  gap: .6rem;
}

.db-controls label {
  display: grid;
  gap: .25rem;
  min-width: 0;
  color: var(--fg-muted);
  font-size: .75rem;
}

.db-controls input {
  width: 100%;
  min-width: 0;
  height: 2.2rem;
  box-sizing: border-box;
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background: var(--canvas);
  color: var(--fg);
  padding: .35rem .55rem;
  font: inherit;
  font-size: .82rem;
  line-height: 1.2;
}

.db-controls input:focus {
  outline: 2px solid var(--accent-muted);
  border-color: var(--accent);
}

.db-actions {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
  margin: .2rem 0 .6rem;
}

.db-widget button {
  border: 1px solid var(--border);
  border-radius: var(--radius-xs);
  background: var(--muted);
  color: var(--fg);
  padding: .4rem .7rem;
  font: inherit;
  font-size: .78rem;
  cursor: pointer;
}

.db-widget button:hover {
  border-color: var(--accent);
}

.db-widget .danger {
  color: #dc6666;
}

.db-records {
  border-top: 1px solid var(--border);
}

.db-record {
  display: flex;
  align-items: center;
  gap: .65rem;
  min-height: 2.4rem;
  border-bottom: 1px solid var(--border);
  font-size: .82rem;
}

.db-record.searched {
  background: var(--accent-muted);
}

.db-record.deleted {
  opacity: .58;
}

.db-offset {
  color: var(--fg-muted);
  font-size: .7rem;
  font-variant-numeric: tabular-nums;
}

.db-record code {
  font-size: .78rem;
}

.db-arrow {
  color: var(--fg-muted);
}

.db-record__value {
  overflow-wrap: anywhere;
  flex: 1;
}

.db-status {
  font-size: .65rem;
  color: #d97757;
}

.db-empty,
.db-message {
  color: var(--accent-text);
  font-size: .8rem;
}

.db-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: .7rem;
}

.db-widget .text-button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-text);
}

@media (min-width: 640px) {
  .db-controls {
    grid-template-columns: 5.5rem minmax(0, 1fr) auto;
    align-items: end;
  }

  .db-actions {
    grid-column: auto;
    margin: 0;
  }

  .db-actions button {
    padding-inline: .55rem;
  }
}
</style>
