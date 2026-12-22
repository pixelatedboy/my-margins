<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';

  export let dir: 'rtl' | 'ltr' = 'rtl';

  export let homeHref = '/';
  export let archiveHref = '/archives/';
  export let postsHref = '/posts/';
  export let aboutHref = '/about/';

  export let labels = {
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
      id: 'top',
      label: labels.top,
      category: 'actions',
      keywords: 'top scroll up بالا ابتدای صفحه',
      icon: 'arrow-up',
      run: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
  ] satisfies Command[];

  $: normalizedQuery = query.trim().toLocaleLowerCase();

  $: filteredCommands = commands.filter((command) => {
    if (!normalizedQuery) return true;

    return `${command.label} ${command.keywords}`
      .toLocaleLowerCase()
      .includes(normalizedQuery);
  });

  $: navigationCommands = filteredCommands.filter(
    (command) => command.category === 'navigation'
  );

  $: actionCommands = filteredCommands.filter(
    (command) => command.category === 'actions'
  );

  function navigate(href: string) {
    window.location.assign(href);
  }

  async function openPalette() {
    if (isOpen) return;

    isOpen = true;
    query = '';
    activeIndex = 0;

    await tick();
    inputElement?.focus();
  }

  function closePalette() {
    isOpen = false;
    query = '';
    activeIndex = 0;
  }

  function runCommand(command: Command) {
    closePalette();
    command.run();
  }

  function handleKeydown(event: KeyboardEvent) {
    const shortcut =
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === 'k';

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

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (filteredCommands.length) {
        activeIndex =
          (activeIndex + 1) % filteredCommands.length;
      }

      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      if (filteredCommands.length) {
        activeIndex =
          (activeIndex - 1 + filteredCommands.length) %
          filteredCommands.length;
      }

      return;
    }

    if (event.key === 'Enter' && filteredCommands.length) {
      event.preventDefault();
      runCommand(filteredCommands[activeIndex]);
    }
  }

  $: if (activeIndex >= filteredCommands.length) {
    activeIndex = Math.max(0, filteredCommands.length - 1);
  }

  function handleInput() {
    activeIndex = 0;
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
        {#if filteredCommands.length === 0}
          <div class="px-3 py-10 text-center text-sm text-fg-muted">
            {labels.noResults}
          </div>
        {:else}
          {#if navigationCommands.length > 0}
            <p class="px-3 pb-2 pt-2 text-[11px] font-semibold tracking-wider text-fg-muted">
              {labels.navigation}
            </p>

            {#each navigationCommands as command}
              {@const index = filteredCommands.indexOf(command)}
              <button
                type="button"
                class:bg-hover={activeIndex === index}
                class="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors hover:bg-hover"
                on:mouseenter={() => (activeIndex = index)}
                on:click={() => runCommand(command)}
              >
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-hover text-fg-muted">
                  {#if command.icon === 'home'}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
                    </svg>
                  {:else if command.icon === 'archive'}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="3" width="18" height="5" rx="1" />
                      <path d="M5 8v12h14V8m-9 4h4" />
                    </svg>
                  {:else if command.icon === 'file-text'}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M8 13h8m-8 4h8" />
                    </svg>
                  {:else}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  {/if}
                </span>

                <span class="flex-1">{command.label}</span>

                {#if activeIndex === index}
                  <svg class="h-4 w-4 text-fg-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                {/if}
              </button>
            {/each}
          {/if}

          {#if actionCommands.length > 0}
            <p class="px-3 pb-2 pt-4 text-[11px] font-semibold tracking-wider text-fg-muted">
              {labels.actions}
            </p>

            {#each actionCommands as command}
              {@const index = filteredCommands.indexOf(command)}
              <button
                type="button"
                class:bg-hover={activeIndex === index}
                class="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors hover:bg-hover"
                on:mouseenter={() => (activeIndex = index)}
                on:click={() => runCommand(command)}
              >
                <span class="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-hover text-fg-muted">
                  {#if command.icon === 'moon'}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                    </svg>
                  {:else}
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="m5 12 7-7 7 7M12 19V5" />
                    </svg>
                  {/if}
                </span>

                <span class="flex-1">{command.label}</span>

                {#if activeIndex === index}
                  <svg class="h-4 w-4 text-fg-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                {/if}
              </button>
            {/each}
          {/if}
        {/if}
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