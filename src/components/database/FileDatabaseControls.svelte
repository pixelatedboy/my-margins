<script lang="ts">
  import './database.css';import FileDatabase from './FileDatabase.svelte'; export let lang:'fa'|'en'='fa'; export let mutable=false;</script><FileDatabase {lang} {mutable} />