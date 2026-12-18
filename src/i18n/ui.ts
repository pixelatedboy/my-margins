import type { Lang } from './config';

/**
 * All user-facing strings of the interface, per language.
 * Placeholders use {curly} syntax and are filled with `format()` from ./utils.
 * Plural-sensitive strings come as `...One` / `...Other` pairs (see `pluralize`).
 * Blog posts and pages are NOT here: they live in src/content/{post,page}/<lang>/.
 */
const fa = {
  site: {
    name: 'حاشیه‌های من',
    description: 'حاشیه‌های من',
    rssDescription: 'روزمرگی‌های یک نوجوان عاشق برنامه‌نویسی',
  },

  nav: {
    home: 'خانه',
    posts: 'پست‌ها',
    about: 'درباره من',
    archive: 'آرشیو',
    main: 'منوی اصلی',
    menu: 'منو',
    mobile: 'منوی موبایل',
    footer: 'فوتر',
  },

  footer: { credit: 'طراحی شده توسط علیرضا...' },

  dock: {
    archive: 'آرشیو',
    home: 'خانه',
    themeToggle: 'تغییر حالت تاریک و روشن',
    backToTop: 'بازگشت به بالا',
  },

  langSwitch: {
    title: 'تغییر زبان',
  },

  search: {
    label: 'جستجو',
    placeholder: 'جستجو...',
    heading: 'نتایج جستجو',
    loading: 'در حال جستجو...',
    noQueryTitle: 'عبارت جستجو وارد نشده',
    noQueryHint: 'برای جستجو، از آیکون جستجو در نوار پایین استفاده کنید.',
    resultsFor: 'نتایج برای «{query}»',
    noResultsTitle: 'نتیجه‌ای پیدا نشد',
    noResultsCount: 'هیچ نتیجه‌ای پیدا نشد',
    noResultsFor: 'هیچ نوشته‌ای با عنوان «{query}» پیدا نشد.',
    countOne: '{n} نتیجه پیدا شد',
    countOther: '{n} نتیجه پیدا شد',
    error: 'هنگام جستجو مشکلی پیش آمد. دوباره تلاش کنید.',
    cardType: 'نوشته',
    cardAction: 'خواندن نوشته',
    untitled: 'بدون عنوان',
    pageTitle: 'نتایج جستجو',
  },

  theme: {
    toggleAria: 'شخصی‌سازی رنگ وبلاگ',
    toggleTitle: 'شخصی‌سازی ظاهر',
    panelAria: 'ابزار شخصی‌سازی رنگ',
    heading: 'شخصی‌سازی ظاهر',
    subheading: 'رنگ دلخواهت رو انتخاب کن',
    close: 'بستن',
    presets: 'رنگ‌های آماده',
    palettesOne: '{n} پالت',
    palettesOther: '{n} پالت',
    selectTheme: 'انتخاب تم {name}',
    custom: 'رنگ سفارشی',
    preview: 'پیش‌نمایش رنگ انتخابی',
    hue: 'فام رنگ',
    chroma: 'شدت رنگ',
    lightness: 'روشنایی رنگ',
    autosave: 'تنظیمات به‌صورت خودکار ذخیره می‌شوند',
    reset: 'بازنشانی',
    percent: '٪',
    presetNames: {
      violet: 'بنفش',
      ocean: 'اقیانوسی',
      teal: 'فیروزه‌ای',
      forest: 'جنگلی',
      amber: 'کهربایی',
      rose: 'رز',
      graphite: 'خاکستری',
    } as Record<string, string>,
  },

  card: {
    readTimeOne: '{n} دقیقه مطالعه',
    readTimeOther: '{n} دقیقه مطالعه',
    readPost: 'مطالعه پست',
    readPostNamed: 'مطالعه پست {title}',
  },

  license: {
    aria: 'مجوز استفاده از نوشته',
    eyebrow: 'دربارهٔ حقوق این نوشته',
    title: 'مجوز استفاده و بازنشر',
    publishedBy: 'این نوشته از سوی {author} تحت مجوز زیر منتشر شده است:',
    termsAria: 'شرایط مجوز',
    by: 'ذکر نام پدیدآورنده',
    nc: 'استفادهٔ غیرتجاری',
    sa: 'انتشار با همان مجوز',
    note: 'برای آگاهی از جزئیات و شرایط استفاده، متن کامل مجوز را مطالعه کنید.',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fa',
  },

  home: {
    title: 'حاشیه‌های من - صفحه اصلی',
    avatarAlt: 'profile',
    tagline: 'یه پسر با ایده‌های بزرگ!',
    intro: 'گوشه‌ای از افکارمو اینجا می‌نویسم...',
    github: 'گیت‌هاب',
    email: 'ایمیل',
    colophon: 'پشت حاشیه‌ها',
    colophonTitle: 'درباره ساخت و فناوری‌های وبلاگ',
    latest: 'آخرین نوشته‌ها',
    viewAll: 'مشاهده همه',
  },

  posts: {
    title: 'همه پست‌ها',
    pageTitle: 'همه پست‌ها - حاشیه‌های من',
    empty: 'هنوز مقاله‌ای منتشر نشده است.',
  },

  post: {
    titleSuffix: 'حاشیه‌های من',
    tocTitle: 'فهرست مطالب',
  },

  categories: {
    title: 'دسته‌بندی‌ها',
    pageTitle: 'دسته‌بندی‌ها - حاشیه‌های من',
    summary: '{tags} از {posts}',
    categoryCountOne: '{n} دسته‌بندی',
    categoryCountOther: '{n} دسته‌بندی',
    all: 'همه دسته‌بندی‌ها',
    postCountOne: '{n} مقاله',
    postCountOther: '{n} مقاله',
    empty: 'هنوز دسته‌بندی‌ای وجود ندارد.',
    emptyTag: 'مقاله‌ای در این دسته‌بندی وجود ندارد.',
    tagPageTitle: '#{tag} - دسته‌بندی‌ها',
    listSeparator: '، ',
  },

  archives: {
    title: 'آرشیو',
    pageTitle: 'آرشیو - حاشیه‌های من',
  },

  notFound: {
    title: '404 — Page Not Found',
    heading: 'این صفحه پیدا نشد.',
    description: 'آدرسی که دنبالشی وجود نداره، حذف شده یا شاید از اول اینجا نبوده.',
    back: 'برگشت به خانه',
  },

  about: {
    pageTitle: 'درباره من - حاشیه‌های من',
    description: 'درباره حاشیه‌های من و چیزهایی که می‌سازم.',
    eyebrow: 'درباره من',
    heroBefore: 'سلام، من ',
    heroAfter: ' هستم.',
    lead: 'یه پسر با ایده‌های بزرگ که عاشق ساختن چیزهاست؛ از بازی و ابزار گرفته تا مدل‌های یادگیری ماشین.',
    noteLabel: 'حاشیه‌ی اول',
    note: '«حاشیه‌های من» جاییه برای ثبت یادداشت‌ها، تجربه‌ها و چیزهایی که وسط یادگرفتن و ساختن بهشون می‌رسم.',
    photoCaption: 'علیرضا',
    skillsTitle: 'مهارت‌ها',
    skillsSub: 'چیزهایی که باهاشون کار می‌کنم',
    skills: [
      { name: 'Rust', description: 'توسعه نرم‌افزار، ابزارها و پروژه‌های سیستمی' },
      { name: 'Python', description: 'هوش مصنوعی، یادگیری ماشین و اسکریپت‌نویسی' },
      { name: 'pytorch', description: 'قدرتی برای ساخت انواع مدل‌ها' },
    ],
    projectsTitle: 'پروژه‌ها',
    projectsSub: 'چیزهایی که ساخته‌ام',
    projects: [
      {
        title: 'حاشیه‌های من',
        description:
          'وبلاگ شخصی برای ثبت یادداشت‌ها، تجربه‌ها و چیزهایی که هنگام ساختن و یادگرفتن به آن‌ها می‌رسم.',
        tags: ['Astro', 'TypeScript', 'Tailwind'],
        href: '#',
      },
      {
        title: 'Sphere',
        description: 'یه مدل زبانی مدرن. البته به دلایلی منتشر نشد',
        tags: ['Python', 'Pytorch', 'ML'],
        href: '#',
      },
      {
        title: 'پژواک',
        description: 'شبکه اجتماعی مینیمال فارسی. آماده استفاده',
        tags: ['Nextjs', 'TypeScript', 'Tailwind'],
        href: 'https://pejvak.gerdoo.app',
      },
    ],
    contactTitle: 'ارتباط',
    contactSub: 'اگه حرفی داری، خوشحال می‌شم بشنوم',
  },
};

export type Dictionary = typeof fa;

const en: Dictionary = {
  site: {
    name: 'My Margins',
    description: 'My Margins',
    rssDescription: 'Everyday notes from a teenager who loves programming',
  },

  nav: {
    home: 'Home',
    posts: 'Posts',
    about: 'About',
    archive: 'Archive',
    main: 'Main navigation',
    menu: 'Menu',
    mobile: 'Mobile navigation',
    footer: 'Footer',
  },

  footer: { credit: 'Designed by Alireza...' },

  dock: {
    archive: 'Archive',
    home: 'Home',
    themeToggle: 'Toggle dark and light mode',
    backToTop: 'Back to top',
  },

  langSwitch: {
    title: 'Change language',
  },

  search: {
    label: 'Search',
    placeholder: 'Search...',
    heading: 'Search results',
    loading: 'Searching...',
    noQueryTitle: 'No search term entered',
    noQueryHint: 'Use the search icon in the bottom bar to search.',
    resultsFor: 'Results for “{query}”',
    noResultsTitle: 'No results found',
    noResultsCount: 'No results found',
    noResultsFor: 'No posts matching “{query}” were found.',
    countOne: '{n} result found',
    countOther: '{n} results found',
    error: 'Something went wrong while searching. Please try again.',
    cardType: 'Post',
    cardAction: 'Read post',
    untitled: 'Untitled',
    pageTitle: 'Search results',
  },

  theme: {
    toggleAria: 'Customize blog colors',
    toggleTitle: 'Customize appearance',
    panelAria: 'Color customization tool',
    heading: 'Customize appearance',
    subheading: 'Pick the color you like',
    close: 'Close',
    presets: 'Preset colors',
    palettesOne: '{n} palette',
    palettesOther: '{n} palettes',
    selectTheme: 'Select the {name} theme',
    custom: 'Custom color',
    preview: 'Selected color preview',
    hue: 'Hue',
    chroma: 'Saturation',
    lightness: 'Lightness',
    autosave: 'Settings are saved automatically',
    reset: 'Reset',
    percent: '%',
    presetNames: {
      violet: 'Violet',
      ocean: 'Ocean',
      teal: 'Teal',
      forest: 'Forest',
      amber: 'Amber',
      rose: 'Rose',
      graphite: 'Graphite',
    },
  },

  card: {
    readTimeOne: '{n} min read',
    readTimeOther: '{n} min read',
    readPost: 'Read post',
    readPostNamed: 'Read post: {title}',
  },

  license: {
    aria: 'Post license',
    eyebrow: 'About the rights to this post',
    title: 'Usage and redistribution license',
    publishedBy: 'This post by {author} is published under the following license:',
    termsAria: 'License terms',
    by: 'Credit the author',
    nc: 'Non-commercial use only',
    sa: 'Share under the same license',
    note: 'To learn the details and conditions of use, read the full license text.',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en',
  },

  home: {
    title: 'My Margins - Home',
    avatarAlt: 'Profile photo',
    tagline: 'A boy with big ideas!',
    intro: 'I write down a little corner of my thoughts here...',
    github: 'GitHub',
    email: 'Email',
    colophon: 'Behind the Margins',
    colophonTitle: 'About how this blog is built and the technology behind it',
    latest: 'Latest posts',
    viewAll: 'View all',
  },

  posts: {
    title: 'All posts',
    pageTitle: 'All posts - My Margins',
    empty: 'No posts have been published yet.',
  },

  post: {
    titleSuffix: 'My Margins',
    tocTitle: 'On this page',
  },

  categories: {
    title: 'Categories',
    pageTitle: 'Categories - My Margins',
    summary: '{tags} across {posts}',
    categoryCountOne: '{n} category',
    categoryCountOther: '{n} categories',
    all: 'All categories',
    postCountOne: '{n} post',
    postCountOther: '{n} posts',
    empty: 'There are no categories yet.',
    emptyTag: 'There are no posts in this category.',
    tagPageTitle: '#{tag} - Categories',
    listSeparator: ', ',
  },

  archives: {
    title: 'Archive',
    pageTitle: 'Archive - My Margins',
  },

  notFound: {
    title: '404 — Page Not Found',
    heading: 'This page could not be found.',
    description:
      'The address you’re looking for doesn’t exist, was removed, or maybe was never here in the first place.',
    back: 'Back to home',
  },

  about: {
    pageTitle: 'About - My Margins',
    description: 'About My Margins and the things I build.',
    eyebrow: 'About me',
    heroBefore: 'Hi, I’m ',
    heroAfter: '.',
    lead: 'A boy with big ideas who loves making things — from games and tools to machine learning models.',
    noteLabel: 'First margin',
    note: '“My Margins” is a place to keep the notes, experiences and things I run into while learning and building.',
    photoCaption: 'Alireza',
    skillsTitle: 'Skills',
    skillsSub: 'Things I work with',
    skills: [
      { name: 'Rust', description: 'Software development, tooling and systems projects' },
      { name: 'Python', description: 'AI, machine learning and scripting' },
      { name: 'pytorch', description: 'The power to build all kinds of models' },
    ],
    projectsTitle: 'Projects',
    projectsSub: 'Things I’ve built',
    projects: [
      {
        title: 'My Margins',
        description:
          'A personal blog for keeping notes, experiences and the things I come across while building and learning.',
        tags: ['Astro', 'TypeScript', 'Tailwind'],
        href: '#',
      },
      {
        title: 'Sphere',
        description: 'A modern language model. It was never released, for reasons.',
        tags: ['Python', 'Pytorch', 'ML'],
        href: '#',
      },
      {
        title: 'Pejvak',
        description: 'A minimal Persian social network. Ready to use.',
        tags: ['Nextjs', 'TypeScript', 'Tailwind'],
        href: 'https://pejvak.gerdoo.app',
      },
    ],
    contactTitle: 'Contact',
    contactSub: 'If you have something to say, I’d love to hear it',
  },
};

export const ui: Record<Lang, Dictionary> = { fa, en };
