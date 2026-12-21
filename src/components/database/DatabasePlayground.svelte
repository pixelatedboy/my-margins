<script lang="ts">
  import './database.css';
  import { appear, bump } from './motion';
  import FileDatabase from './FileDatabase.svelte';
  import FileSequence from './FileSequence.svelte';
  import Compaction from './Compaction.svelte';
  import BuildIndex from './BuildIndex.svelte';
  import SearchIndex from './SearchIndex.svelte';
  import SparseIndex from './SparseIndex.svelte';
  import LSM from './LSM.svelte';
  import type { Locale } from './types';

  export let lang: Locale = 'fa';
  const fa = lang === 'fa';
  let active = 0;
  const chapters = fa
    ? ['فایل ساده', 'فایل فقط‌افزودنی', 'قطعه‌ها و فشرده‌سازی', 'ساخت شاخص', 'جست‌وجو با شاخص', 'شاخص خلوت', 'درخت LSM']
    : ['The humble file', 'Append-only file', 'Segments & compaction', 'Build an index', 'Search with an index', 'Sparse index', 'LSM tree'];
  const descriptions = fa
    ? ['با ساده‌ترین شکل ذخیره‌سازی شروع کن: چند جفت کلید و مقدار در یک فایل.',
       'به‌جای دست‌کاری داده‌های قبلی، تغییرات را به انتهای فایل اضافه کن.',
       'فایل را به قطعه‌های کوچک‌تر تقسیم کن و نسخه‌های قدیمی را پاک‌سازی کن.',
       'برای پیدا کردن سریع‌تر رکوردها، محل آن‌ها را در یک شاخص نگه دار.',
       'از شاخص برای پیدا کردن محل رکورد استفاده کن، نه پیمایش کل فایل.',
       'همه آدرس‌ها را نگه ندار؛ فقط چند نقطه راهنما ذخیره کن.',
       'ساختارهای حافظه و دیسک را کنار هم قرار بده.']
    : ['Start with the simplest storage model: key-value pairs in a file.',
       'Instead of rewriting old data, append each change to the end.',
       'Split the file into segments and remove stale records.',
       'Keep record locations in an index to make lookups faster.',
       'Use the index to locate a record without scanning the whole file.',
       'Store a few landmarks instead of every single offset.',
       'Bring the in-memory and on-disk structures together.'];
</script>

<section class="db-series" dir={fa ? 'rtl' : 'ltr'}>
  <header class="db-series__intro">
    <p class="db-kicker">{fa ? 'آزمایشگاه تعاملی' : 'INTERACTIVE LAB'}</p>
    <h2>{fa ? 'با هم یک دیتابیس می‌سازیم' : "Let's build a database"}</h2>
    <p>{fa ? 'هر مرحله یک مشکل تازه را حل می‌کند. با ابزارها کار کن و ببین ساختار دیتابیس چطور تکامل پیدا می‌کند.' : 'Each step solves a new problem. Experiment with the controls and watch the database evolve.'}</p>
  </header>

  <nav class="db-chapters" aria-label={fa ? 'بخش‌های آزمایشگاه' : 'Lab chapters'}>
    {#each chapters as chapter, i}
      <button class:active={active === i} type="button" on:click={() => active = i}>
        <span class="db-chapters__number">{String(i + 1).padStart(2, '0')}</span>
        <span>{chapter}</span>
      </button>
    {/each}
  </nav>

  <div class="db-chapter">
    {#key active}<div in:appear>
    <div class="db-chapter__heading">
      <span class="db-kicker">{fa ? `مرحله ${active + 1} از ${chapters.length}` : `STEP ${active + 1} OF ${chapters.length}`}</span>
      <h3>{chapters[active]}</h3>
      <p>{descriptions[active]}</p>
    </div>
    {#if active === 0}
      <FileDatabase lang={lang} mutable={true} />
    {:else if active === 1}
      <FileDatabase lang={lang} mutable={false} />
    {:else if active === 2}
      <Compaction lang={lang} />
    {:else if active === 3}
      <BuildIndex lang={lang} />
    {:else if active === 4}
      <SearchIndex lang={lang} />
    {:else if active === 5}
      <SparseIndex lang={lang} />
    {:else}
      <LSM lang={lang} />
    {/if}
    </div>{/key}
  </div>

  <footer class="db-series__footer">
    <button type="button" class="db-secondary" disabled={active === 0} on:click={() => active -= 1}>{fa ? 'قبلی' : 'Previous'}</button>
    <span>{#key active}<span class="db-bump" in:bump>{active + 1}</span>{/key} / {chapters.length}</span>
    <button type="button" class="db-primary" disabled={active === chapters.length - 1} on:click={() => active += 1}>{fa ? 'بعدی' : 'Next'}</button>
  </footer>
</section>

<style>
  .db-series { color:var(--fg); margin:2rem 0; font:inherit; }
  .db-series__intro { border-block:1px solid var(--border); padding:1.2rem 0; }
  .db-series__intro h2 { margin:.25rem 0 .4rem; font-size:clamp(1.35rem,3vw,1.8rem); line-height:1.5; }
  .db-series__intro p:last-child,.db-chapter__heading p { color:var(--fg-muted); margin:0; }
  .db-kicker { color:var(--accent-text); font-size:.72rem; font-weight:750; letter-spacing:.08em; }
  .db-chapters { display:flex; gap:.4rem; overflow-x:auto; padding:.8rem 0; border-bottom:1px solid var(--border); scrollbar-width:thin; }
  .db-chapters button { display:flex; align-items:center; gap:.5rem; flex:none; border:1px solid transparent; border-radius:var(--radius-xs); padding:.55rem .7rem; color:var(--fg-muted); background:transparent; font:inherit; font-size:.82rem; cursor:pointer; }
  .db-chapters button:hover { background:var(--hover); color:var(--fg); }
  .db-chapters button.active { border-color:var(--border-strong); color:var(--fg); background:var(--muted); }
  .db-chapters__number { color:var(--accent-text); font-size:.7rem; font-variant-numeric:tabular-nums; }
  .db-chapter { padding:1.25rem 0; }
  .db-chapter__heading { margin-bottom:1.1rem; }
  .db-chapter__heading h3 { margin:.2rem 0; font-size:1.25rem; }
  .db-series__footer { display:flex; align-items:center; justify-content:space-between; border-top:1px solid var(--border); padding-top:1rem; color:var(--fg-muted); font-size:.8rem; }
  .db-series button:disabled { opacity:.35; cursor:not-allowed; }
  .db-primary,.db-secondary { border-radius:var(--radius-xs); padding:.5rem .9rem; font:inherit; cursor:pointer; }
  .db-primary { background:var(--accent); color:white; border:1px solid var(--accent); }
  .db-secondary { border:1px solid var(--border); background:transparent; color:var(--fg); }
</style>
