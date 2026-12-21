<script lang="ts">
  import './database.css';
  import { appear, enter } from './motion';
  export let lang: 'fa' | 'en' = 'fa';
  let longer = false;
</script>
<div class="resize-demo" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <p>{lang === 'fa' ? 'اندازه رکورد را تغییر بده و ببین داده‌های بعدی چه می‌شوند.' : 'Change the record size and see what happens to the following data.'}</p>
  <button on:click={() => longer = !longer}>{longer ? (lang === 'fa' ? 'بازگرداندن اندازه' : 'Restore size') : (lang === 'fa' ? 'افزودن متن به رکورد ۰۰۵' : 'Expand record 005')}</button>
  <div class="resize-track"><span>001 · Alice</span><span class:long={longer}>005 · {#key longer}<span class="resize-text" in:appear>{longer ? 'Green apple and ripe mango' : 'Green apple'}</span>{/key}</span><span class:moved={longer}>008 · Bob</span><span class:moved={longer}>012 · Carol</span></div>
  {#if longer}<small in:enter>{lang === 'fa' ? 'رکوردهای بعدی باید جابه‌جا شوند تا فضای بیشتری ایجاد شود.' : 'Following records need to move to make room.'}</small>{/if}
</div>
<style>
.resize-demo{border-block:1px solid var(--border);padding:.8rem 0;color:var(--fg)}p,small{color:var(--fg-muted);font-size:.8rem}.resize-demo button{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.45rem .7rem;font:inherit;font-size:.78rem;cursor:pointer}.resize-track{display:flex;gap:.4rem;overflow:hidden;margin:.8rem 0}.resize-track>span{flex:none;padding:.55rem;border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);font: .72rem ui-monospace,monospace;transition:all .25s}.resize-track .long{border-color:var(--accent);background:var(--accent-muted)}.resize-track .moved{transform:translateX(1rem)}
</style>
