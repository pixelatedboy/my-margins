<script lang="ts">
  import './database.css';
  import { bump } from './motion';
  import type { Locale } from './types';
  export let lang: Locale = 'fa';
  let value = 'Berlin';
  let indexOffset = 1;
  let updated = false;
  const fa = lang === 'fa';
</script>
<div class="update-index" dir={fa ? 'rtl' : 'ltr'}>
  <span class="db-kicker">{fa ? 'به‌روزرسانی شاخص' : 'INDEX UPDATE'}</span>
  <p>{fa ? 'وقتی رکورد جدیدی به انتهای فایل اضافه می‌شود، شاخص هم باید محل آخرین نسخه را بشناسد.' : 'When a new record is appended, the index must point to the newest version.'}</p>
  <div class="versions"><div><small>{fa?'فایل':'FILE'}</small><code>bob → Oslo</code>{#key updated}<code class="db-bump" in:bump class:latest={updated}>bob → {value}</code>{/key}</div><div><small>{fa?'شاخص':'INDEX'}</small>{#key indexOffset}<strong class="db-bump" in:bump>bob → {indexOffset}</strong>{/key}</div></div>
  <div class="actions"><input bind:value aria-label={fa?'مقدار جدید':'New value'}/><button on:click={()=>{updated=true;indexOffset=2}}>{fa?'ثبت نسخه جدید':'Append new version'}</button><button class="reset" on:click={()=>{updated=false;indexOffset=1;value='Berlin'}}>{fa?'بازنشانی':'Reset'}</button></div>
</div>
<style>
.update-index{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.update-index p{font-size:.8rem;color:var(--fg-muted)}.versions{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}.versions>div{display:grid;gap:.4rem;padding:.7rem;border:1px solid var(--border);border-radius:var(--radius-xs)}.versions small{color:var(--fg-muted)}.versions code,.versions strong{font-size:.8rem}.latest{color:var(--accent-text)}.actions{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.7rem}.actions input{min-width:5rem;flex:1;border:1px solid var(--border);border-radius:var(--radius-xs);padding:.45rem;background:var(--canvas);color:var(--fg);font:inherit}.actions button{border:1px solid var(--border);border-radius:var(--radius-xs);padding:.45rem .65rem;background:var(--muted);color:var(--fg);font:inherit;font-size:.75rem;cursor:pointer}.actions .reset{background:transparent}
</style>
