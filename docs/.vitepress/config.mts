import { defineConfig } from 'vitepress'
import llmstxt, { copyOrDownloadAsMarkdownButtons } from 'vitepress-plugin-llms'
import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons'

const repo = 'https://github.com/sak0a/cs2-inspect-lib'
const nodeCs2 = 'https://github.com/sak0a/node-cs2'
const sponsor = 'https://github.com/sponsors/sak0a'
const paypal = 'https://www.paypal.com/paypalme/sakoacom'

const heart = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>'

export default defineConfig({
  title: 'CS2 Inspect',
  description: 'Encode, decode and inspect Counter-Strike 2 items with TypeScript.',
  base: '/cs2-inspect-lib/',
  cleanUrls: false,
  lastUpdated: true,
  vite: {
    plugins: [
      groupIconVitePlugin(),
      llmstxt({
        description: 'TypeScript library for encoding and decoding Counter-Strike 2 inspect URLs, with optional Steam Game Coordinator lookups through node-cs2.',
        details: [
          '- Package: `cs2-inspect-lib` on npm. Node.js 22.12+.',
          '- Entry points: `cs2-inspect-lib` (everything), `cs2-inspect-lib/core` (browser-safe, no Steam), `cs2-inspect-lib/steam` (authenticated APIs).',
          '- Embedded inspect links decode offline. Legacy `S…A…D…` / `M…A…D…` links need an initialized Steam client.',
          `- Steam and protobuf support come from [node-cs2](${nodeCs2}).`
        ].join('\n')
      })
    ]
  },
  markdown: {
    config(md) {
      md.use(copyOrDownloadAsMarkdownButtons)
      md.use(groupIconMdPlugin)
    }
  },
  themeConfig: {
    siteTitle: 'CS2 Inspect',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API', link: '/api' },
      { text: 'Protocol', link: '/guide/protocol' },
      {
        text: 'More',
        items: [
          { text: 'node-cs2 (GC client)', link: nodeCs2 },
          { text: 'Changelog', link: `${repo}/blob/master/CHANGELOG.md` },
          { text: 'llms.txt (for AI tools)', link: 'https://sak0a.github.io/cs2-inspect-lib/llms.txt' },
          { text: 'Sponsor on GitHub', link: sponsor },
          { text: 'Donate via PayPal', link: paypal }
        ]
      }
    ],
    sidebar: [
      { text: 'Start here', items: [
        { text: 'Getting started', link: '/guide/getting-started' },
        { text: 'Inspect links', link: '/guide/inspect-links' },
        { text: 'Creating items', link: '/guide/creating-items' },
        { text: 'Weapons & paints', link: '/guide/weapon-data' }
      ] },
      { text: 'Go further', items: [
        { text: 'Steam integration', link: '/guide/steam' },
        { text: 'Batches, validation & editing', link: '/guide/item-tools' },
        { text: 'Command line', link: '/guide/cli' },
        { text: 'API reference', link: '/api' },
        { text: 'Protocol compatibility', link: '/guide/protocol' }
      ] },
      { text: 'Project', items: [
        { text: 'node-cs2', link: nodeCs2 },
        { text: 'Sponsor ♥', link: sponsor },
        { text: 'PayPal', link: paypal }
      ] }
    ],
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: repo },
      { icon: { svg: heart }, link: sponsor, ariaLabel: 'Sponsor on GitHub' }
    ],
    editLink: { pattern: `${repo}/edit/master/docs/:path` },
    outline: [2, 3],
    footer: {
      message: `Released under the MIT License. Built on <a href="${nodeCs2}">node-cs2</a>. <a href="${sponsor}">Sponsor</a> or <a href="${paypal}">donate via PayPal</a>.`,
      copyright: 'CS2 Inspect · Community tooling for Counter-Strike 2'
    }
  }
})
