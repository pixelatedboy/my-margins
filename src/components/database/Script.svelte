<script lang="ts">
  import './database.css';
  import { enter } from './motion';
  export let lang:'fa'|'en'='fa';
  export let code='db.set("hello", "world")';
  export let output='OK';
  let ran=false;
</script>
<div class="script-demo" dir={lang==='fa'?'rtl':'ltr'}>
  <pre><code>{code}</code></pre>
  <button on:click={()=>ran=true}>{lang==='fa'?'اجرای نمونه':'Run example'}</button>
  {#if ran}<p aria-live="polite" in:enter>{lang==='fa'?'خروجی':'Output'}: <code>{output}</code></p>{/if}
</div>
<style>
.script-demo{border-block:1px solid var(--border);padding:.8rem 0;color:var(--fg)}pre{overflow:auto;background:var(--muted);border:1px solid var(--border);border-radius:var(--radius-xs);padding:.7rem;font-size:.78rem}button{border:1px solid var(--border);border-radius:var(--radius-xs);background:var(--muted);color:var(--fg);padding:.4rem .7rem;font:inherit;font-size:.78rem;cursor:pointer}p{font-size:.8rem;color:var(--accent-text)}
</style>
