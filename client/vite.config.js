// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';
// import { VitePWA } from 'vite-plugin-pwa';

// export default defineConfig({
//   plugins: [
//     tailwindcss(),
//     react({
//       babel: {
//         plugins: [['babel-plugin-react-compiler']],
//       },
//     }),
//     VitePWA({
//       registerType: 'autoUpdate',
//       devOptions: {
//         enabled: true, // Lets you test the PWA install prompt on localhost during `npm run dev`
//       },
//       includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'logo.jpg'],
//       workbox: {
//         cleanupOutdatedCaches: true,
//         navigateFallbackDenylist: [/^\/api/], // Prevents SW from intercepting API paths
//       },
//       manifest: {
//         id: '/',
//         name: 'Doxtell',
//         short_name: 'Doxtell',
//         description: 'Distraction-free creative space for artworks, diaries, and communities.',
//         theme_color: '#09090b',
//         background_color: '#09090b',
//         display: 'standalone',
//         scope: '/',
//         start_url: '/',
//         icons: [
//           { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
//           { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
//           {
//             src: '/pwa-512x512.png',
//             sizes: '512x512',
//             type: 'image/png',
//             purpose: 'maskable',
//           },
//         ],
//       },
//     }),
//   ],
// });



import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    tailwindcss(),

    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),

    VitePWA({
      registerType: 'autoUpdate',

      // Use production builds for reliable PWA testing.
      devOptions: {
        enabled: false,
      },

      includeAssets: [
        'favicon.ico',
        'logo.jpg',
        'apple-touch-icon.png',
      ],

      manifest: {
        id: '/',
        name: 'Doxtell',
        short_name: 'Doxtell',

        description:
          'A creative space to share artworks, explore diaries, discover ideas and connect.',

        start_url: '/',
        scope: '/',

        display: 'standalone',

        background_color: '#09090b',
        theme_color: '#09090b',

        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      workbox: {
        cleanupOutdatedCaches: true,

        navigateFallbackDenylist: [
          /^\/api/,
        ],

        // Keep precaching limited to application assets.
        globPatterns: [
          '**/*.{js,css,html,ico,png,svg,woff,woff2}',
        ],
      },
    }),
  ],
});
