import { defineConfig } from 'vitepress'

// The documentation site: https://nikolozdolidze.github.io/mosaic-browser-releases/
// (GitHub Pages serves a project's site under its repository's name).
const BASE = '/mosaic-browser-releases/'
const REPO = 'https://github.com/nikolozdolidze/mosaic-browser-releases'

export default defineConfig({
  lang: 'en-US',
  title: 'Mosaic Browser',
  titleTemplate: ':title · Mosaic Browser',
  description: 'Documentation for Mosaic Browser: a browser for Windows, built on Firefox for heavy multitasking and for security.',
  base: BASE,
  cleanUrls: true,
  head: [['link', { rel: 'icon', type: 'image/png', href: `${BASE}favicon.png` }]],
  themeConfig: {
    logo: '/logo.png',
    nav: [
      { text: 'Get started', link: '/guide/', activeMatch: '^/guide/' },
      {
        text: 'Features',
        items: [
          { text: 'Tabs and windows', link: '/tabs/splits' },
          { text: 'Privacy and security', link: '/privacy/' },
          { text: 'Passwords', link: '/passwords/' },
          { text: 'Everyday browsing', link: '/browsing/address-bar' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Settings', link: '/reference/settings' },
          { text: 'Keyboard shortcuts', link: '/reference/keyboard-shortcuts' },
          { text: 'Your data on this computer', link: '/reference/your-data' },
          { text: 'Known limits', link: '/reference/known-limits' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting' },
          { text: 'Release notes', link: '/reference/release-notes' },
        ],
      },
      { text: 'Download', link: `${REPO}/releases/latest` },
    ],
    sidebar: [
      {
        text: 'Get started',
        collapsed: false,
        items: [
          { text: 'What Mosaic Browser is', link: '/guide/' },
          { text: 'Installing', link: '/guide/installing' },
          { text: 'The first start', link: '/guide/first-start' },
          { text: 'Updating', link: '/guide/updating' },
          { text: 'Uninstalling', link: '/guide/uninstalling' },
          { text: 'Checking the download', link: '/guide/verifying-downloads' },
        ],
      },
      {
        text: 'Tabs and windows',
        collapsed: false,
        items: [
          { text: 'Splits', link: '/tabs/splits' },
          { text: 'The tab strip', link: '/tabs/tab-strip' },
          { text: 'Tab groups', link: '/tabs/tab-groups' },
          { text: 'Workspaces', link: '/tabs/workspaces' },
          { text: 'Profiles', link: '/tabs/profiles' },
          { text: 'Closed tabs and saved sessions', link: '/tabs/sessions' },
          { text: 'Resting tabs', link: '/tabs/resting-tabs' },
          { text: 'Peek at a link', link: '/tabs/peek' },
          { text: 'Find in page and in all tabs', link: '/tabs/find' },
          { text: 'The command palette and menu', link: '/tabs/command-palette' },
          { text: 'The sidebar', link: '/tabs/sidebar' },
          { text: 'Custom panels', link: '/tabs/custom-panels' },
          { text: 'Sound and media controls', link: '/tabs/sound-and-media' },
          { text: 'Picture-in-picture and video', link: '/tabs/picture-in-picture' },
          { text: 'Right-click menus', link: '/tabs/right-click-menus' },
          { text: 'Windows and pop-ups', link: '/tabs/windows' },
        ],
      },
      {
        text: 'Privacy and security',
        collapsed: false,
        items: [
          { text: 'Overview and security levels', link: '/privacy/' },
          { text: 'Sandboxes', link: '/privacy/sandboxes' },
          { text: 'Private tabs and windows', link: '/privacy/private-tabs' },
          { text: 'Private tabs with Tor', link: '/privacy/tor' },
          { text: 'Links from other apps', link: '/privacy/links-from-other-apps' },
          { text: 'Shields: ads and trackers', link: '/privacy/shields' },
          { text: 'Filter lists and your own filters', link: '/privacy/filter-lists' },
          { text: 'Tracking protection and cookies', link: '/privacy/tracking-protection' },
          { text: 'Fingerprinting protection', link: '/privacy/fingerprinting' },
          { text: 'Dangerous sites', link: '/privacy/dangerous-sites' },
          { text: 'Secure connections and DNS', link: '/privacy/connections' },
          { text: 'Site settings and permissions', link: '/privacy/site-settings' },
          { text: 'What the browser connects to', link: '/privacy/what-is-sent' },
        ],
      },
      {
        text: 'Passwords, addresses and cards',
        collapsed: false,
        items: [
          { text: 'The vault', link: '/passwords/' },
          { text: 'Unlocking and locking', link: '/passwords/unlocking' },
          { text: 'Filling in and saving', link: '/passwords/filling' },
          { text: 'Two-factor codes', link: '/passwords/two-factor-codes' },
          { text: 'The Passwords page', link: '/passwords/managing' },
          { text: "How it's protected", link: '/passwords/how-its-protected' },
        ],
      },
      {
        text: 'Everyday browsing',
        collapsed: false,
        items: [
          { text: 'The address bar and search', link: '/browsing/address-bar' },
          { text: 'The new tab page', link: '/browsing/new-tab-page' },
          { text: 'Bookmarks', link: '/browsing/bookmarks' },
          { text: 'History and clearing data', link: '/browsing/history' },
          { text: 'Downloads', link: '/browsing/downloads' },
          { text: 'Torrents', link: '/browsing/torrents' },
          { text: 'Extensions', link: '/browsing/extensions' },
          { text: 'Screenshots and other tools', link: '/browsing/tools' },
          { text: 'Sharing your screen', link: '/browsing/screen-sharing' },
          { text: 'Languages and spell check', link: '/browsing/languages' },
          { text: 'Appearance and the toolbar', link: '/browsing/appearance' },
        ],
      },
      {
        text: 'Reference',
        collapsed: false,
        items: [
          { text: 'Settings', link: '/reference/settings' },
          { text: 'Keyboard shortcuts', link: '/reference/keyboard-shortcuts' },
          { text: 'Your data on this computer', link: '/reference/your-data' },
          { text: 'Known limits', link: '/reference/known-limits' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting' },
          { text: 'Release notes', link: '/reference/release-notes' },
          { text: 'Licenses', link: '/reference/licenses' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'On this page' },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: REPO }],
    docFooter: { prev: 'Previous', next: 'Next' },
    footer: {
      message: 'Mosaic Browser is built on Firefox. Its own code is under the Mozilla Public License 2.0.',
      copyright: `Something wrong or unclear? <a href="${REPO}/issues">Open an issue</a>.`,
    },
  },
})
