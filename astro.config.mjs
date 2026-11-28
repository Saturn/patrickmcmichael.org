// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import preact from '@astrojs/preact';

import expressiveCode from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';

// https://astro.build/config
export default defineConfig({
    site: 'https://patrickmcmichael.org',
    trailingSlash: 'always',
    // Fetch internal pages ahead of a click (on hover/tap by default), so navigation feels instant
    prefetch: {
        prefetchAll: true,
        defaultStrategy: 'hover',
    },
    experimental: {
        // In Chrome/Edge, fully render prefetched pages in the background so clicks swap
        // in instantly (Speculation Rules API). Other browsers fall back to plain prefetch.
        clientPrerender: true,
    },
    redirects: {
        // The post list lives at the site root
        '/blog/': '/',
        // Old Gatsby URLs served posts at the site root
        '/flask-google-login/': '/blog/flask-google-login/',
        '/wfh-fitbit-steps/': '/blog/wfh-fitbit-steps/',
    },
    integrations: [
        expressiveCode({
            // Follow the site's theme toggle (data-theme on <html>), not the OS setting
            themes: ['one-light', 'one-dark-pro'],
            useDarkModeMediaQuery: false,
            themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
            plugins: [pluginLineNumbers()],
            defaultProps: {
                // Wrap long lines instead of scrolling sideways
                wrap: true,
                // Line numbers only where a block asks for them with `showLineNumbers`
                showLineNumbers: false,
            },
            styleOverrides: {
                codeFontFamily:
                    "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            },
            // After changing these options, run `pnpm astro sync --force`:
            // the content cache otherwise keeps the old code block styles.
        }),
        mdx(),
        sitemap(),
        preact(),
    ],
    // Downloaded from Fontsource at build time and served from this site
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'Source Serif 4',
            cssVariable: '--font-source-serif',
            weights: [400, 700],
            styles: ['normal', 'italic'],
            subsets: ['latin'],
            fallbacks: ['Georgia', 'serif'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'Inter',
            cssVariable: '--font-inter',
            weights: [400, 700],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['system-ui', 'sans-serif'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'JetBrains Mono',
            cssVariable: '--font-jetbrains-mono',
            weights: [400],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['monospace'],
        },
    ],
});
