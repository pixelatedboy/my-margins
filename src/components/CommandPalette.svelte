<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { navigate as astroNavigate } from 'astro:transitions/client';
  import { fade, fly } from 'svelte/transition';

  export let dir: 'rtl' | 'ltr' = 'rtl';

  export let homeHref = '/';
  export let archiveHref = '/archives/';
  export let postsHref = '/posts/';
  export let aboutHref = '/about/';

  export let categoriesHref = '/categories/';
  export let rssHref = '/rss.xml';
  export let searchHref = '/search/';
  export let switchHref = '/en/';
  export let email = '';
  export let githubHref = '';

  export let labels = {
    colors: 'Change theme colors',
    categories: 'Categories',
    rss: 'RSS feed',
    language: 'فارسی',
    copyEmail: 'Copy email',
    sendEmail: 'Send an email',
    copyLink: 'Copy page link',
    github: 'GitHub',
    copied: 'Copied',
    copyFailed: 'Could not copy. Copy it manually:',
    results: 'Posts',
    allResults: 'See all results',
    searching: 'Searching...',
    searchError: 'Post search is unavailable',
    title: 'Command Palette',
    placeholder: 'Search commands...',
    navigation: 'Navigation',
    actions: 'Actions',
    home: 'Home',
    archive: 'Archive',
    posts: 'Posts',
    about: 'About',
    theme: 'Toggle theme',
    top: 'Back to top',
    noResults: 'No commands found',
    hint: 'Navigate',
    select: 'Select',
    close: 'Close',
  };

  type Command = {
    id: string;
    label: string;
    category: 'navigation' | 'actions';
    keywords: string;
    icon: string;
    run: () => void;
    keepOpen?: boolean;
  };

  type Item = Omit<Command, 'category' | 'keywords'> & {
    category: Command['category'] | 'results';
    keywords?: string;
    excerpt?: string;
  };

  const icons: Record<string, string> = {
    home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    archive: 'M3 3h18v5H3zM5 8v12h14V8m-9 4h4',
    'file-text': 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8m-8 4h8',
    user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M5 21v-2a7 7 0 0 1 14 0v2',
    moon: 'M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z',
    'arrow-up': 'm5 12 7-7 7 7M12 19V5',
    tag: 'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01',
    rss: 'M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    mail: 'M3 5h18v14H3zm0 1 9 7 9-7',
    link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m2 7a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
    github: 'm8 7-5 5 5 5m8-10 5 5-5 5',
    palette: 'M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3c0-4.7-4-8.5-9-8.5zM7.5 10h.01M11 7h.01M15.5 8.5h.01',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14m9 16-4-4',
  };

  let isOpen = false;
  let query = '';
  let activeIndex = 0;
  let inputElement: HTMLInputElement;

  $: commands = [
    {
      id: 'home',
      label: labels.home,
      category: 'navigation',
      keywords: 'home homepage خانه صفحه اصلی',
      icon: 'home',
      run: () => navigate(homeHref),
    },
    {
      id: 'archive',
      label: labels.archive,
      category: 'navigation',
      keywords: 'archive articles آرشیو نوشته‌ها',
      icon: 'archive',
      run: () => navigate(archiveHref),
    },
    {
      id: 'posts',
      label: labels.posts,
      category: 'navigation',
      keywords: 'posts articles نوشته پست‌ها',
      icon: 'file-text',
      run: () => navigate(postsHref),
    },
    {
      id: 'about',
      label: labels.about,
      category: 'navigation',
      keywords: 'about profile درباره من',
      icon: 'user',
      run: () => navigate(aboutHref),
    },
    {
      id: 'categories',
      label: labels.categories,
      category: 'navigation',
      keywords: 'categories tags دسته‌بندی برچسب',
      icon: 'tag',
      run: () => navigate(categoriesHref),
    },
    {
      id: 'theme',
      label: labels.theme,
      category: 'actions',
      keywords: 'theme dark light تم تاریک روشن',
      icon: 'moon',
      run: () => {
        document.getElementById('dock-theme-toggle')?.click();
      },
    },
    {
      id: 'colors',
      label: labels.colors,
      category: 'actions',
      keywords: 'theme color accent change تغییر تم رنگ پوسته',
      icon: 'palette',
      run: () => {
        document
          .querySelector<HTMLButtonElement>('[aria-controls="theme-playground-panel"][aria-expanded="false"]')
          ?.click();
      },
    },
    {
      id: 'top',
      label: labels.top,
      category: 'actions',
      keywords: 'top scroll up بالا ابتدای صفحه',
      icon: 'arrow-up',
      run: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'language',
      label: labels.language,
      category: 'actions',
      keywords: 'language english persian farsi زبان فارسی انگلیسی',
      icon: 'globe',
      run: () => navigate(switchHref),
    },
    {
      id: 'copy-email',
      label: copiedId === 'copy-email' ? labels.copied : labels.copyEmail,
      category: 'actions',
      keywords: 'copy email contact کپی ایمیل تماس',
      icon: 'copy',
      run: () => copy('copy-email', email),
      keepOpen: true,
    },
    {
      id: 'send-email',
      label: labels.sendEmail,
      category: 'actions',
      keywords: 'send email mail contact ارسال ایمیل تماس',
      icon: 'mail',
      run: () => navigate(`mailto:${email}`),
    },
    {
      id: 'copy-link',
      label: copiedId === 'copy-link' ? labels.copied : labels.copyLink,
      category: 'actions',
      keywords: 'copy link url share کپی لینک نشانی اشتراک',
      icon: 'link',
      run: () => copy('copy-link', window.location.href),
      keepOpen: true,
    },
    {
      id: 'github',
      label: labels.github,
      category: 'actions',
      keywords: 'github code source گیت‌هاب کد',
      icon: 'github',
      run: () => window.open(githubHref, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'rss',
      label: labels.rss,
      category: 'actions',
      keywords: 'rss feed subscribe خوراک اشتراک',
      icon: 'rss',
      run: () => navigate(rssHref),
    },
  ] satisfies Command[];

  // Treat Arabic/Persian letter variants and half-spaces as equal.
  const normalize = (value: string) =>
    value
      .toLocaleLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/\u200c/g, ' ')
      .trim();

  $: normalizedQuery = normalize(query);

  $: filteredCommands = commands.filter((command) =>
    normalize(`${command.label} ${command.keywords}`).includes(normalizedQuery)
  );

  let posts: Item[] = [];
  let status: 'idle' | 'loading' | 'done' | 'error' = 'idle';
  let searchRun = 0;
  let searchTimer: number;

  $: searchPosts(query.trim());

  function searchPosts(term: string) {
    const run = ++searchRun;
    clearTimeout(searchTimer);
    posts = [];

    if (term.length < 2) {
      status = 'idle';
      return;
    }

    status = 'loading';
    searchTimer = window.setTimeout(async () => {
      try {
        // Built by Pagefind at `astro build`; loaded only when first needed.
        const pagefind = await import(
          /* @vite-ignore */ new URL(`${import.meta.env.BASE_URL}pagefind/pagefind.js`, window.location.origin).href
        );
        const { results } = await pagefind.search(term);
        const data = await Promise.all(results.slice(0, 5).map((r: any) => r.data()));
        if (run !== searchRun) return;

        posts = data.map((post: any) => ({
          id: post.url,
          label: post.meta?.title ?? post.url,
          excerpt: post.excerpt,
          category: 'results',
          icon: 'file-text',
          run: () => navigate(post.url),
        }));
        status = 'done';
      } catch {
        if (run === searchRun) status = 'error';
      }
    }, 180);
  }

  // Capture the term now: the palette clears `query` before running a command.
  $: searchUrl = `${searchHref}?q=${encodeURIComponent(query.trim())}`;

  $: allResults = posts.length
    ? [{
        id: 'all-results',
        label: labels.allResults,
        category: 'results' as const,
        icon: 'search',
        run: ((url) => () => navigate(url))(searchUrl),
      }]
    : [];

  $: items = [...filteredCommands, ...posts, ...allResults] as Item[];

  $: groups = (['navigation', 'actions', 'results'] as const)
    .map((id) => ({
      id,
      title: labels[id],
      items: items.filter((item) => item.category === id),
    }))
    .filter((group) => group.items.length);

  let copiedId = '';
  let failedText = '';
  let closeTimer: number;

  async function copy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copiedId = id;
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(closePalette, 900);
    } catch {
      failedText = text;
    }
  }

  function resetFeedback() {
    window.clearTimeout(closeTimer);
    copiedId = '';
    failedText = '';
  }

  async function move(step: number) {
    if (!items.length) return;
    activeIndex = (activeIndex + step + items.length) % items.length;
    await tick();
    document.getElementById(`cp-item-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }

  function navigate(href: string) {
    // صفحه‌های داخلی بدون رفرش کامل باز می‌شوند تا موزیک قطع نشود.
    const internal = href.startsWith('/') && href !== rssHref && href !== switchHref;
    if (internal) astroNavigate(href);
    else window.location.assign(href);
  }

  async function openPalette() {
    if (isOpen) return;

    isOpen = true;
    query = '';
    activeIndex = 0;
    resetFeedback();

    await tick();
    inputElement?.focus();
  }

  function closePalette() {
    resetFeedback();
    isOpen = false;
    query = '';
    activeIndex = 0;
  }

  function runCommand(command: Item) {
    if (!command.keepOpen) closePalette();
    command.run();
  }

  function handleKeydown(event: KeyboardEvent) {
    const shortcut =
      (event.ctrlKey || event.metaKey) &&
      // event.code keeps the shortcut working on a Persian keyboard layout.
      (event.key.toLowerCase() === 'k' || event.code === 'KeyK');

    if (shortcut) {
      event.preventDefault();

      if (isOpen) {
        closePalette();
      } else {
        openPalette();
      }

      return;
    }

    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      move(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }

    if (event.key === 'Enter' && !event.isComposing && items[activeIndex]) {
      event.preventDefault();
      runCommand(items[activeIndex]);
    }
  }

  $: if (activeIndex >= items.length) {
    activeIndex = Math.max(0, items.length - 1);
  }

  function handleInput() {
    activeIndex = 0;
    resetFeedback();
  }

  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('command-palette:open', openPalette);

    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.removeEventListener('command-palette:open', openPalette);
    };
  });
</script>

{#if isOpen}
  <div
    class="fixed inset-0 z-[100] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
    transition:fade={{ duration: 120 }}
    on:click={closePalette}
    role="presentation"
  >
    <section
      class="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-canvas text-fg shadow-2xl"
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      transition:fly={{ y: -8, duration: 160 }}
      on:click|stopPropagation
    >
      <div class="flex items-center gap-3 border-b border-border px-4">
        <svg
          class="h-5 w-5 shrink-0 text-fg-muted"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          bind:this={inputElement}
          bind:value={query}
          on:input={handleInput}
          class="h-14 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-muted"
          placeholder={labels.placeholder}
          autocomplete="off"
          spellcheck="false"
          aria-label={labels.placeholder}
        />

        <kbd class="rounded border border-border px-2 py-1 text-xs text-fg-muted">
          ESC
        </kbd>
      </div>

      <div class="max-h-[min(60vh,420px)] overflow-y-auto p-2">
        {#each groups as group (group.id)}
          <p class="px-3 pb-2 pt-3 text-[11px] font-semibold tracking-wider text-fg-muted">
            {group.title}
          </p>

          {#each group.items as command (command.id)}
            {@const index = items.indexOf(command)}
            <button
              type="button"
              id={`cp-item-${index}`}
              class:bg-hover={activeIndex === index}
              class="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors hover:bg-hover"
              on:mouseenter={() => (activeIndex = index)}
              on:click={() => runCommand(command)}
            >
              <span class="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-hover text-fg-muted">
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d={icons[command.icon]} />
                </svg>
              </span>

              <span class="min-w-0 flex-1">
                <span class="block">{command.label}</span>
                {#if command.excerpt}
                  <!-- Pagefind escapes excerpts and only adds <mark>. -->
                  <span class="block truncate text-xs text-fg-muted">{@html command.excerpt}</span>
                {/if}
              </span>
            </button>
          {/each}
        {/each}

        <div class="text-center text-sm text-fg-muted" aria-live="polite">
          {#if failedText}
            <p class="p-3">{labels.copyFailed} <bdi class="select-all">{failedText}</bdi></p>
          {:else if copiedId}
            <p class="sr-only">{labels.copied}</p>
          {:else if status === 'loading'}
            <p class="p-3">{labels.searching}</p>
          {:else if status === 'error'}
            <p class="p-3">{labels.searchError}</p>
          {:else if !items.length}
            <p class="px-3 py-10">{labels.noResults}</p>
          {/if}
        </div>
      </div>

      <footer class="flex items-center gap-4 border-t border-border px-4 py-3 text-[11px] text-fg-muted">
        <span>↑↓ {labels.hint}</span>
        <span>↵ {labels.select}</span>
        <span>ESC {labels.close}</span>
        <span class="ms-auto">Ctrl K</span>
      </footer>
    </section>
  </div>
{/if}