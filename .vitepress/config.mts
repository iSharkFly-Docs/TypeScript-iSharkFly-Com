import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme, type LocaleConfig } from 'vitepress';

// Sidebar of the official documentation, written by scripts/import-typescript-website.mjs.
const docsSidebar: DefaultTheme.SidebarItem[] = JSON.parse(
  fs.readFileSync(new URL('../scripts/nav.json', import.meta.url), 'utf8'));

// Same layout as Angular-iSharkFly-Com: Simplified Chinese at the site root, English under /en/.
const EN_PREFIX = '/en';
const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');

function enLink(link: string) {
  return link.startsWith('/') ? EN_PREFIX + link : link;
}

function mapSidebarLinks(items: DefaultTheme.SidebarItem[], mapLink: (link: string) => string): DefaultTheme.SidebarItem[] {
  return items.map(item => ({
    ...item,
    ...(item.items ? { items: mapSidebarLinks(item.items, mapLink) } : {}),
    ...(item.link ? { link: mapLink(item.link) } : {}),
  }));
}

// Pages that exist on the English site (relative to site/en/). The language switcher links to
// the same page in the other language when it is listed here, otherwise to that language's home.
function listPages(dir: string, rel = ''): string[] {
  if (!fs.existsSync(dir))
    return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const entryRel = rel + entry.name;
    if (entry.isDirectory())
      return listPages(path.join(dir, entry.name), `${entryRel}/`);
    return entry.name.endsWith('.md') ? [entryRel] : [];
  });
}

const UPSTREAM_REPO_URL = 'https://github.com/microsoft/TypeScript-website';
const FORUM_URL = 'https://www.isharkfly.com/';
const REPO_URL = 'https://src.sharkdat.com/iSharkFly-Docs/TypeScript-iSharkFly-Com';

// iSharkFly links shown as a dropdown at the end of the nav bar.
function isharkflyNav(zh: boolean): DefaultTheme.NavItem {
  return {
    text: 'iSharkFly',
    items: [
      { text: 'iSharkFly', link: FORUM_URL },
      { text: zh ? '文档导航' : 'Docs Portal', link: 'https://docs.isharkfly.com/' },
      { text: zh ? '本站源码' : 'Source Code', link: REPO_URL },
    ],
  };
}

const guideSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'TypeScript 文档手册',
    items: [
      { text: '关于本文档', link: '/about' },
      { text: '联系方式', link: '/contact' },
    ],
  },
  {
    text: '简介',
    items: [
      { text: '简介', link: '/overview/' },
      { text: '什么是 TypeScript', link: '/overview/what-is-typescript' },
    ],
  },
];

const zhThemeText: DefaultTheme.Config = {
  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一页', next: '下一页' },
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  langMenuLabel: '切换语言',
  skipToContentLabel: '跳到正文',
  notFound: {
    title: '页面未找到',
    quote: '你要找的页面不存在，或者已经被移动。',
    linkLabel: '返回首页',
    linkText: '返回首页',
  },
  footer: {
    message: '本书采用「保持署名—非商用」创意共享 4.0 许可证。',
    copyright: 'Copyright © iSharkFly',
  },
};

const zhSearchText = {
  button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
  modal: {
    displayDetails: '显示详细列表',
    resetButtonTitle: '清除查询',
    backButtonTitle: '关闭搜索',
    noResultsText: '没有找到结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc',
    },
  },
};

const locales: LocaleConfig<DefaultTheme.Config> = {
  root: {
    label: '简体中文',
    lang: 'zh-CN',
    link: '/',
    title: 'TypeScript',
    description: 'TypeScript 文档手册',
    themeConfig: {
      ...zhThemeText,
      nav: [
        { text: '官方文档', link: '/docs/handbook/intro', activeMatch: '^/docs/' },
        { text: '简介', link: '/overview/', activeMatch: '^/overview/' },
        { text: '关于', link: '/about', activeMatch: '^/(about|contact)' },
        isharkflyNav(true),
      ],
      sidebar: {
        '/docs/': docsSidebar,
        '/': guideSidebar,
      },
    },
  },
  en: {
    label: 'English',
    lang: 'en-US',
    link: `${EN_PREFIX}/`,
    title: 'TypeScript',
    description: 'TypeScript documentation',
    themeConfig: {
      nav: [
        { text: 'Docs', link: enLink('/docs/handbook/intro'), activeMatch: `^${EN_PREFIX}/docs/` },
        isharkflyNav(false),
      ],
      sidebar: {
        [`${EN_PREFIX}/docs/`]: mapSidebarLinks(docsSidebar, enLink),
      },
      footer: {
        message: 'Licensed under CC BY-NC 4.0.',
        copyright: 'Copyright © iSharkFly',
      },
    },
  },
};

export default defineConfig({
  srcDir: 'site',
  lang: 'zh-CN',
  title: 'TypeScript',
  description: 'TypeScript 文档手册',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  head: [
    ['link', { rel: 'icon', href: 'https://www.typescriptlang.org/favicon-32x32.png' }],
    // Google Tag Manager
    ['script', {}, `(function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
            'gtm.start':
                new Date().getTime(), event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src =
            'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-W3NL9V');`],
    // End Google Tag Manager
  ],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    config: md => {
      const defaultCodeInline = md.renderer.rules.code_inline!;
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) =>
        defaultCodeInline(tokens, idx, options, env, self).replace(/^<code/, '<code v-pre');
      const defaultText = md.renderer.rules.text!;
      md.renderer.rules.text = (tokens, idx, options, env, self) =>
        defaultText(tokens, idx, options, env, self).replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;');
    },
  },
  locales,
  themeConfig: {
    logo: 'https://www.typescriptlang.org/favicon-32x32.png',
    search: {
      provider: 'local',
      options: {
        locales: { root: { translations: zhSearchText } },
      },
    },
    outline: { level: [2, 3] },
    socialLinks: [
      { icon: 'github', link: UPSTREAM_REPO_URL },
    ],
    languageSwitcher: {
      enPrefix: EN_PREFIX,
      pages: { root: listPages(path.join(siteDir, 'en')) },
    },
  } as DefaultTheme.Config,
  vite: {
    build: { chunkSizeWarningLimit: 4096 },
    resolve: {
      // Replace VitePress's locale menu with the reading-language switcher (as in Angular-iSharkFly-Com).
      alias: [
        {
          find: /^.*\/VPNavBarTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavBarLanguageSwitcher.vue', import.meta.url)),
        },
        {
          find: /^.*\/VPNavScreenTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavScreenLanguageSwitcher.vue', import.meta.url)),
        },
      ],
    },
  },
});
