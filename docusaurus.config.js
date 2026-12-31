// @ts-check
// SETUP - replace orlee-gillis in 3 spots below.

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Ridgeline Documentation',
  tagline: 'Customer documentation for Ridgeline, produced by an AI-automated pipeline',
  favicon: 'img/favicon.svg',

  organizationName: 'orlee-gillis', // (1)
  projectName: 'ridgeline-docs',

  url: 'https://orlee-gillis.github.io', // (2)
  baseUrl: '/ridgeline-docs/',
  trailingSlash: true, // Ensures all generated links include trailing slashes, fixes lychee link checker compatibility

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/orlee-gillis/ridgeline-docs/edit/main/', // (3)
          routeBasePath: '/',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Ridgeline Docs',
        items: [
          { type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Documentation' },
        ],
      },
      footer: {
        style: 'dark',
        copyright: 'Ridgeline is a fictional product. This site is a work example of an AI-automated documentation project.',
      },
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
    }),
};

export default config;
