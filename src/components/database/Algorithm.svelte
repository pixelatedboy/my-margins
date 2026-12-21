<script lang="ts">
  import './database.css';
  import { bump } from './motion';
  export let lang: 'fa' | 'en' = 'fa';
  let sorted = false;
  let lower = 20;
  let upper = 60;
  const values = [8,14,19,23,31,38,44,51,57,63,72,81];
  $: visible = values.filter(v=>v>=lower && v<=upper);
</script>
<div class="range-demo" dir={lang==='fa'?'rtl':'ltr'}>
  <span class="db-kicker">{lang==='fa'?'پرس‌وجوی بازه‌ای':'RANGE QUERY'}</span>
  <p>{lang==='fa'?'بازه موردنظر را تنظیم کن و ببین کدام کلیدها در آن قرار می‌گیرند.':'Adjust the range and see which keys fall inside it.'}</p>
  <label><span>{lang==='fa'?'از':'From'}: {#key lower}<span class="db-bump" in:bump>{lower}</span>{/key}</span><input type="range" min="0" max="80" bind:value={lower} on:input={()=>{if(+lower>+upper)upper=lower}}/></label>
  <label><span>{lang==='fa'?'تا':'To'}: {#key upper}<span class="db-bump" in:bump>{upper}</span>{/key}</span><input type="range" min="20" max="100" bind:value={upper} on:input={()=>{if(+upper<+lower)lower=upper}}/></label>
  <div class="range-values">{#each values as n}<span class:inside={n>=lower&&n<=upper}>{n}</span>{/each}</div>
  <p class="result">{#key visible.length}<span class="db-bump" in:bump>{visible.length}</span>{/key} {lang==='fa'?'رکورد در بازه':'records in range'}: {visible.join(', ')}</p>
</div>
<style>
.range-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.range-demo p,.range-demo label{font-size:.8rem;color:var(--fg-muted)}.range-demo label{display:grid;grid-template-columns:4rem 1fr;align-items:center;gap:.5rem;margin:.5rem 0}.range-demo input{accent-color:var(--accent)}.range-values{display:flex;flex-wrap:wrap;gap:.3rem;margin:.8rem 0}.range-values span{padding:.35rem .45rem;border:1px solid var(--border);border-radius:4px;font: .72rem ui-monospace,monospace;color:var(--fg-muted)}.range-values .inside{background:var(--accent-muted);border-color:var(--accent);color:var(--fg)}.result{color:var(--accent-text)!important}
</style>
