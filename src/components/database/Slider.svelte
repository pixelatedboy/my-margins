<script lang="ts">
  import './database.css';
  import { bump } from './motion';
  export let lang:'fa'|'en'='fa';
  export let min=1; export let max=12; export let value=5;
  export let label='Records';
  const fa=lang==='fa';
</script>
<label class="slider" dir={fa?'rtl':'ltr'}><span>{fa?'تعداد رکوردها':'Number of records'}: <strong>{#key value}<span class="db-bump" in:bump>{value}</span>{/key}</strong></span><input type="range" min={min} max={max} bind:value /></label>
<style>
.slider{display:grid;gap:.35rem;color:var(--fg);font-size:.8rem}.slider strong{color:var(--accent-text)}input{width:100%;accent-color:var(--accent)}
</style>
