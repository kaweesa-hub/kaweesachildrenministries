import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {SEO_ROUTES, SITE_ORIGIN} from './src/data/seoRoutes';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits static clean-URL HTML entry points (e.g. dist/programs.html) with
      // page-specific title, meta description, canonical URL, OpenGraph, Twitter,
      // and BreadcrumbList JSON-LD so every page is independently indexable.
      {
        name: 'generate-seo-route-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

          for (const route of SEO_ROUTES) {
            if (route.path === '/') continue;
            const slug = route.path.replace(/^\//, '');
            const pageUrl = `${SITE_ORIGIN}${route.path}`;
            const safeTitle = escapeHtmlAttr(route.title);
            const safeDesc = escapeHtmlAttr(route.description);

            const breadcrumbJsonLd = JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${SITE_ORIGIN}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: route.breadcrumbName,
                  item: pageUrl,
                },
              ],
            });

            let pageHtml = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${safeDesc}" />`,
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
                `<link rel="canonical" href="${pageUrl}" />`,
              )
              .replace(
                new RegExp(
                  `(<link\\s+rel="alternate"\\s+hreflang="[^"]*"\\s+href=")${SITE_ORIGIN}/(\\?lang=[a-z]+)?("\\s*/>)`,
                  'g',
                ),
                `$1${pageUrl}$2$3`,
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:url" content="${pageUrl}" />`,
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:title" content="${safeTitle}" />`,
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${safeDesc}" />`,
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:title" content="${safeTitle}" />`,
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${safeDesc}" />`,
              )
              .replace(
                '</head>',
                `    <script id="kcm-breadcrumb-ld" type="application/ld+json">${breadcrumbJsonLd}</script>\n  </head>`,
              )
              .replace(
                /<noscript>[\s\S]*?<\/noscript>/,
                `<noscript><main><h1>${safeTitle}</h1><p>${safeDesc}</p><p><a href="/">Kaweesa Children’s Ministries Home</a> · Wakiso District, Uganda · URSB Reg. No. 80034726846345 · Contact: kaweesaministries@gmail.com</p></main></noscript>`,
              );

            fs.writeFileSync(path.join(distDir, `${slug}.html`), pageHtml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
