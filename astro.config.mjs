import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { SITE_NAME, SITE_URL } from './src/lib/site.ts';

import tailwindcss from '@tailwindcss/vite';

// The deploy workflow sets these for GitHub Pages project pages (https://<owner>.github.io/<repo>/).
const BASE_PATH = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: process.env.SITE_URL || SITE_URL,
  base: BASE_PATH,

  compressHTML: true,

  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },

  integrations: [
    sitemap(),
    mdx(),
    starlight({
      title: SITE_NAME,
      disable404Route: true,
      pagefind: false,
      expressiveCode: false,
      titleDelimiter: '-',
      components: {
        Header: './src/components/book/BookHeader.astro',
        MobileMenuFooter: './src/components/book/BookMobileMenuFooter.astro',
        PageFrame: './src/components/book/BookFrame.astro',
        TwoColumnContent: './src/components/book/BookTwoColumn.astro',
        ThemeProvider: './src/components/layout/SiteRuntime.astro',
      },
      customCss: ['./src/components/book/book.css'],
      sidebar: [
        {
          label: 'Chapters',
          items: [
            'investing',
            'investing/reading-list',
            {
              label: 'The Gold Book',
              items: [
                'investing/gold-book',
                {
                  label: 'Ⅰ 黄金的本质与历史',
                  collapsed: true,
                  items: ['investing/gold-book/01-origins', 'investing/gold-book/02-history'],
                },
                {
                  label: 'Ⅱ 宏观经济与货币体系',
                  collapsed: true,
                  items: [
                    'investing/gold-book/03-reserves',
                    'investing/gold-book/04-liquidity',
                    'investing/gold-book/05-cycles',
                  ],
                },
                {
                  label: 'Ⅲ 市场结构与定价机制',
                  collapsed: true,
                  items: [
                    'investing/gold-book/06-markets',
                    'investing/gold-book/07-intermediaries',
                    'investing/gold-book/08-pricing',
                  ],
                },
                {
                  label: 'Ⅳ 投资工具与资产配置',
                  collapsed: true,
                  items: ['investing/gold-book/09-instruments', 'investing/gold-book/10-portfolio'],
                },
                {
                  label: 'Ⅴ 定价模型与量化研究',
                  collapsed: true,
                  items: [
                    'investing/gold-book/11-models',
                    'investing/gold-book/12-factors',
                    'investing/gold-book/13-strategies',
                  ],
                },
                {
                  label: 'Ⅵ 风险管理',
                  collapsed: true,
                  items: ['investing/gold-book/14-sizing', 'investing/gold-book/15-risk'],
                },
                {
                  label: 'Ⅶ 专题与附录',
                  collapsed: true,
                  items: ['investing/gold-book/16-regions', 'investing/gold-book/17-reference'],
                },
              ],
            },
          ],
        },
      ],
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
