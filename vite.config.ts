import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Preloads the two fonts that render above the fold (Bungee 400 for the
 * hero headline, Inter 500 for body copy). Their URLs are content-hashed,
 * so we read them from the bundle instead of hard-coding paths.
 */
function preloadFonts(): Plugin {
  const wanted = [/bungee-latin-400-normal.*\.woff2$/, /inter-latin-500-normal.*\.woff2$/];
  return {
    name: 'learnshift-preload-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {});
      return wanted
        .map((re) => files.find((f) => re.test(f)))
        .filter((f): f is string => Boolean(f))
        .map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head' as const,
        }));
    },
  };
}

/**
 * Route-aware modulepreload. Pages are lazy chunks, which the browser would
 * only discover after the main bundle runs. At build time we map each route
 * to its page chunk (plus that chunk's own static imports) and inject a tiny
 * inline script that preloads just the current route's files, in parallel
 * with the main bundle.
 */
function preloadRouteChunks(): Plugin {
  const pages: Record<string, string> = {
    '/students': 'Students',
    '/parents': 'Parents',
    '/teachers': 'Teachers',
    '/privacy': 'Privacy',
    '/how-it-works': 'HowItWorks',
    '/download': 'Download',
    '/faq': 'Faq',
    '/privacy-policy': 'Legal',
    '/terms': 'Legal',
    '/why-learnshift': 'WhyLearnShift',
  };
  return {
    name: 'learnshift-preload-routes',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const bundle = ctx.bundle ?? {};
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const byName = (name: string) =>
        chunks.find((c) => c.type === 'chunk' && c.facadeModuleId?.replace(/\\/g, '/').endsWith(`/src/pages/${name}.tsx`));
      const collect = (file: string, out: Set<string>) => {
        if (out.has(file)) return;
        out.add(file);
        const c = bundle[file];
        if (c && c.type === 'chunk') c.imports.forEach((i) => collect(i, out));
      };
      const map: Record<string, string[]> = {};
      for (const [route, name] of Object.entries(pages)) {
        const c = byName(name);
        if (!c || c.type !== 'chunk') continue;
        const files = new Set<string>();
        collect(c.fileName, files);
        map[route] = [...files];
      }
      const code = `(function(){var m=${JSON.stringify(map)};var p=location.pathname.replace(/\\/+$/,'')||'/';var f=m[p];if(!f)return;f.forEach(function(s){var l=document.createElement('link');l.rel='modulepreload';l.href='/'+s;document.head.appendChild(l);});})();`;
      return [{ tag: 'script', children: code, injectTo: 'head' as const }];
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadFonts(), preloadRouteChunks()],
  server: { port: 5180 },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        // Vendor chunks cache separately from site code and download in parallel.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/](react-router|react-router-dom)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion|lenis)[\\/]/ },
          ],
        },
      },
    },
  },
});
