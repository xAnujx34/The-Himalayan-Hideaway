import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  const isBuild = command === 'build';
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const allowIndexing = (process.env.VITE_ALLOW_INDEXING ?? env.VITE_ALLOW_INDEXING) === 'true';
  const siteUrl = (
    process.env.VITE_SITE_URL ??
    env.VITE_SITE_URL ??
    'https://the-himalayan-hideaway.netlify.app'
  ).replace(/\/+$/, '');

  return {
    define: isBuild
      ? {
          'process.env.NODE_ENV': JSON.stringify('production'),
        }
      : undefined,
    plugins: [
      react(),
      tailwindcss(),
      // Synchronizes robots meta, canonical/OG URLs, robots.txt, sitemap.xml, and Netlify _headers
      // with VITE_ALLOW_INDEXING so portfolio demo protection can be toggled cleanly for live launches.
      {
        name: 'configurable-seo-demo-mode',
        transformIndexHtml(html: string): string {
          const robotsContent = allowIndexing ? 'index, follow' : 'noindex, nofollow';
          return html
            .replace(
              /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
              `<meta name="robots" content="${robotsContent}" />`
            )
            .replaceAll('https://the-himalayan-hideaway.netlify.app', siteUrl);
        },
        closeBundle(error?: Error): void {
          if (error || !isBuild) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const robotsTxt = allowIndexing
            ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
            : `# Portfolio demonstration mode: indexing is intentionally disabled by default.\n# Build with VITE_ALLOW_INDEXING=true when adapting for a real business.\nUser-agent: *\nDisallow: /\n`;
          fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/?view=room&amp;room=valley</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/?view=room&amp;room=pinewood</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/?view=room&amp;room=cottage</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/?view=enquiry</loc>
    <priority>0.7</priority>
  </url>
</urlset>
`;
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

          const headersLines = [
            '/assets/*',
            '  Cache-Control: public, max-age=31536000, immutable',
            '',
            '/src/assets/images/opt/*',
            '  Cache-Control: public, max-age=31536000, immutable',
            '',
            '/og-image.jpg',
            '  Cache-Control: public, max-age=86400',
            '',
            '/index.html',
            '  Cache-Control: public, max-age=0, must-revalidate',
            '',
            '/*',
            '  X-Content-Type-Options: nosniff',
            '  Referrer-Policy: strict-origin-when-cross-origin',
            ...(allowIndexing ? [] : ['  X-Robots-Tag: noindex, nofollow']),
            '',
          ];
          fs.writeFileSync(path.join(distDir, '_headers'), headersLines.join('\n'), 'utf8');
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      target: 'es2020',
      cssMinify: true,
      sourcemap: false,
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/lucide-react/')) {
              return 'icons';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
