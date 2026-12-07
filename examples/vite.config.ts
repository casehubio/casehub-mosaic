import { defineConfig } from 'vite';
import { resolve } from 'path';
import { generateMosaicAliases } from './vite-mosaic-aliases.js';

const projectRoot = resolve(__dirname, '..');

export default defineConfig({
  root: __dirname,
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        export: resolve(__dirname, 'export.html'),
      },
    },
  },
  resolve: {
    alias: [
      // Overrides for components without index.ts (must precede auto-generated)
      { find: '@casehubio/mosaic-casehub-diagram', replacement: resolve(projectRoot, 'components/casehub-diagram/src/casehub-diagram.ts') },
      { find: '@casehubio/mosaic-swf-diagram', replacement: resolve(projectRoot, 'components/swf-diagram/src/swf-diagram.ts') },
      { find: '@casehubio/agent-manifest-editor', replacement: resolve(projectRoot, 'components/agent-manifest-editor/src') },
      ...generateMosaicAliases(projectRoot),

      // Pages packages
      { find: '@casehubio/pages-table', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-table/dist') },
      { find: '@casehubio/pages-primitives', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-primitives/dist') },
      { find: '@casehubio/pages-diagram-core', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-diagram-core/dist') },
      { find: '@casehubio/pages-code-editor', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-code-editor/dist') },
      { find: '@casehubio/pages-editor-core', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-editor-core/dist') },
      { find: /^@casehubio\/graph-renderer\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/graph-renderer/dist/$1') },
      { find: '@casehubio/graph-renderer', replacement: resolve(projectRoot, '.casehub-packages/packages/graph-renderer/dist') },
      { find: /^@casehubio\/graph-core\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/graph-core/dist/$1') },
      { find: '@casehubio/graph-core', replacement: resolve(projectRoot, '.casehub-packages/packages/graph-core/dist') },
      { find: /^@casehubio\/pages-viz\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/pages-viz/dist/$1') },
      { find: '@casehubio/pages-viz', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-viz/dist') },
      { find: '@casehubio/pages-ui-components', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-ui-components/dist') },
      { find: /^@casehubio\/pages-ui-tokens\/dist\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/pages-ui-tokens/dist/$1') },
      { find: '@casehubio/pages-ui-tokens', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-ui-tokens/dist') },
      { find: /^@casehubio\/pages-component\/dist\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/pages-component/dist/$1') },
      { find: '@casehubio/pages-component', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-component/dist') },
      { find: /^@casehubio\/pages-data\/dist\/(.*)/, replacement: resolve(projectRoot, '.casehub-packages/packages/pages-data/dist/$1') },
      { find: '@casehubio/pages-data', replacement: resolve(projectRoot, '.casehub-packages/packages/pages-data/dist') },

      // Third-party
      { find: '@tisoap/react-flow-smart-edge', replacement: resolve(projectRoot, 'node_modules/@tisoap/react-flow-smart-edge/dist/index.mjs') },
      { find: '@drdreo/heatmap', replacement: resolve(__dirname, 'src/stubs/drdreo-heatmap.ts') },
      { find: /^react$/, replacement: resolve(projectRoot, 'node_modules/react') },
      { find: /^react\/(.*)/, replacement: resolve(projectRoot, 'node_modules/react') + '/$1' },
      { find: /^react-dom$/, replacement: resolve(projectRoot, 'node_modules/react-dom') },
      { find: /^react-dom\/(.*)/, replacement: resolve(projectRoot, 'node_modules/react-dom') + '/$1' },
      { find: 'lit', replacement: resolve(projectRoot, 'node_modules/lit') },
      { find: 'lit/decorators.js', replacement: resolve(projectRoot, 'node_modules/lit/decorators.js') },
      { find: '@lit/reactive-element', replacement: resolve(projectRoot, 'node_modules/@lit/reactive-element') },
    ],
  },
  esbuild: {
    target: 'es2022',
    tsconfigRaw: JSON.stringify({
      compilerOptions: {
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    }),
  },
  server: {
    port: 3000,
    open: true,
    hmr: { overlay: false },
    fs: {
      allow: ['..'],
    },
  },
});
