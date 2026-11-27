// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

import expressiveCode from 'astro-expressive-code';

// https://astro.build/config
export default defineConfig({
    site: 'https://patrickmcmichael.org',
    trailingSlash: 'always',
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
            themes: ['github-light', 'github-dark'],
            useDarkModeMediaQuery: false,
            themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
        }),
        mdx(),
        sitemap(),
        preact(),
    ],
});
