<script lang="ts">
  import './database.css';
  import { bump, enter, shift } from './motion';
  export let lang: 'fa'|'en'='fa';
  let input='42'; let values=[42,21,68,12,31,55,83];
  let message='';
  function insert(){const n=Number(input);if(!Number.isFinite(n)||values.includes(n))return;values=[...values,n].sort((a,b)=>a-b);message=(lang==='fa'?'عدد اضافه شد: ':'Inserted: ')+n;}
  function reset(){values=[42,21,68,12,31,55,83];message='';}
  $: levels=[values.slice(0,1),values.slice(1,3),values.slice(3)];
</script>
<div class="tree-demo" dir={lang==='fa'?'rtl':'ltr'}>
  <span class="db-kicker">{lang==='fa'?'درخت جست‌وجو':'SEARCH TREE'}</span>
  <p>{lang==='fa'?'یک کلید وارد کن و ساختار درخت مرتب‌شده را تغییر بده. این نمایش آموزشی و ساده‌شده است.':'Insert a key and inspect the sorted tree structure. This is a simplified teaching view.'}</p>
  <div class="tree-levels">{#each levels as level}<div class="tree-level">{#each level as n (n)}<span in:bump animate:shift>{n}</span>{/each}</div>{/each}</div>
  <div class="tree-controls"><input bind:value={input} inputmode="numeric" aria-label={lang==='fa'?'عدد':'Number'}/><button on:click={insert}>{lang==='fa'?'درج':'Insert'}</button><button class="quiet" on:click={reset}>{lang==='fa'?'بازنشانی':'Reset'}</button></div>
  {#if message}{#key message}<p class="result" in:enter>{message}</p>{/key}{/if}
</div>
<style>
.tree-demo{border-block:1px solid var(--border);padding:1rem 0;color:var(--fg)}.db-kicker{font-size:.68rem;color:var(--accent-text);font-weight:750}.tree-demo>p{font-size:.8rem;color:var(--fg-muted)}.tree-levels{display:grid;gap:.6rem;justify-items:center;margin:1rem 0}.tree-level{display:flex;justify-content:center;gap:.7rem}.tree-level span{display:grid;place-items:center;width:2.2rem;height:2.2rem;border:1px solid var(--border-strong);border-radius:50%;background:var(--muted);font: .75rem ui-monospace,monospace}.tree-level:first-child span{border-color:var(--accent);background:var(--accent-muted)}.tree-controls{display:flex;gap:.4rem}.tree-controls input{min-width:0;width:5rem;border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--canvas);color:var(--fg);padding:.4rem}.tree-controls button{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.4rem .65rem;font:inherit;font-size:.78rem}.tree-controls .quiet{background:transparent}.result{color:var(--accent-text);font-size:.8rem}
</style>
