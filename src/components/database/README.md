# Database interactive components (Svelte)

These components are a Svelte/TypeScript reimplementation of the interactive ideas in nan.fyi's
"Build Your Own Database" article, adapted to the visual tokens already used by My Margins.

## Use in Astro MDX

```astro
---
import DatabasePlayground from '../../../components/database/DatabasePlayground.svelte';
---
<DatabasePlayground client:visible lang="fa" />
```

Use `lang="en"` for the English article. The component reads the site's existing CSS custom
properties (`--fg`, `--fg-muted`, `--canvas`, `--muted`, `--border`, `--accent`,
`--accent-muted`, `--radius-xs`) and intentionally avoids introducing a separate theme.

## Components

- `DatabasePlayground.svelte`: connected chapter flow.
- `FileDatabase.svelte`: mutable and append-only key/value file. `FileDatabaseVisualizer.svelte` and `FileDatabaseControls.svelte` are compatibility entry points matching the original article's component names.
- `FileSequence.svelte` and `FileResizing.svelte`: byte layout and in-place growth.
- `Compaction.svelte`: segments, stale values and tombstones.
- `BuildIndex.svelte`, `SearchIndex.svelte`, `UpdateIndex.svelte`: index lifecycle.
- `SparseIndex.svelte` and `Algorithm.svelte`: sparse index and range query. `RangeQuery.svelte` is the named wrapper.
- `BalancedTree.svelte`, `TreeControls.svelte`, `HardDrive.svelte`: supporting visual experiments.
- `LSM.svelte`, `LSMVisual.svelte`, `CompactionControls.svelte`, `MobileWrapper.svelte`: Memtable and disk/SSTable flow and responsive wrapper.
- `Script.svelte`, `Slider.svelte`, `DotAnimation.svelte`: small reusable primitives.

The shared `database.css` file provides the visual system: compact technical labels, layered surfaces, clear focus states, responsive layouts, and reduced-motion support. It consumes the blog theme variables rather than hard-coding a separate palette.

The components retain Svelte 5-compatible legacy component syntax (`export let`, legacy event directives) so they can be dropped into an existing Svelte 5 Astro project without forcing a wholesale API migration. The two broken shorthand bindings in `SparseIndex` and `LSM` are corrected.

The demos are educational models, not production storage engines. In particular, the tree and
disk views are simplified visual explanations. The file/index/LSM demos use local component state
and do not access a real filesystem or database.
