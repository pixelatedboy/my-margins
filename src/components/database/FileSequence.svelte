<script lang="ts">
  import './database.css';
  import { enter } from './motion';
  export let lang: 'fa' | 'en' = 'fa';
  export let updateable = false;
  let expanded = false;
  const bytes = ['00','05','H','e','l','l','o',' ','w','o','r','l','d','00','07','g','r','e','e','n'];
</script>
<div class="sequence" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
  <div class="sequence__head"><strong>{lang === 'fa' ? 'نمای بایتی فایل' : 'FILE BYTE VIEW'}</strong><button on:click={() => expanded = !expanded}>{expanded ? (lang === 'fa' ? 'نمای ساده' : 'Simplify') : (lang === 'fa' ? 'نمایش جزئیات' : 'Show details')}</button></div>
  <div class="bytes">{#each bytes as byte, i}<span class:record-start={i === 0 || i === 13} class:changed={updateable && i >= 13 && i < 17}>{byte}</span>{/each}</div>
  <div class="sequence__legend"><span>00–05 <small>{lang === 'fa' ? 'کلید و طول' : 'key and length'}</small></span><span>{lang === 'fa' ? 'داده‌ها به‌صورت پیوسته ذخیره می‌شوند' : 'Data is stored as a contiguous byte sequence'}</span></div>
  {#if expanded}<p class="sequence__note" in:enter>{lang === 'fa' ? 'هر رکورد به بایت‌های متوالی تبدیل می‌شود. تغییر اندازه یک رکورد می‌تواند محل داده‌های بعدی را جابه‌جا کند.' : 'Each record becomes a sequence of bytes. Changing its size may move all following data.'}</p>{/if}
</div>
<style>
.sequence{border-block:1px solid var(--border);padding:.8rem 0;color:var(--fg)}.sequence__head,.sequence__legend{display:flex;justify-content:space-between;gap:1rem;align-items:center;font-size:.72rem}.sequence__head strong{letter-spacing:.06em}.sequence button{border:0;background:none;color:var(--accent-text);font:inherit;cursor:pointer}.bytes{display:flex;flex-wrap:wrap;gap:2px;margin:1rem 0}.bytes span{display:grid;place-items:center;min-width:1.55rem;height:1.8rem;padding:0 .2rem;background:var(--muted);border:1px solid var(--border);border-radius:3px;font: .72rem ui-monospace,monospace}.bytes .record-start{border-inline-start:2px solid var(--accent)}.bytes .changed{background:var(--accent-muted);border-color:var(--accent)}.sequence__legend{color:var(--fg-muted)}.sequence small{display:block}.sequence__note{font-size:.8rem;color:var(--fg-muted);margin:.7rem 0 0}
</style>
