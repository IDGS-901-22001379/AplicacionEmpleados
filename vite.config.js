import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Genera el SW por ti (generateSW)
      registerType: 'prompt',       // avisa cuando hay nueva versión
      injectRegister: 'auto',       // registra el SW automáticamente
      devOptions: { enabled: true },

      // Copia todos tus assets de /public a /dist
      includeAssets: [
        'favicon.svg',      // si tienes favicon.svg
        'android/*',
        'ios/*',
        'windows11/*'
      ],

      // Manifest Web App
      manifest: {
        name: 'Aplicación Empleados',
        short_name: 'Empleados',
        description: 'CRUD de empleados (alta, edición, eliminación) con React + Vite + PWA.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0ea5e9',
        display_override: ['fullscreen', 'minimal-ui', 'window-controls-overlay'],

        // ICONOS QUE USA EL INSTALADOR (no es necesario listar los 100+).
        // Los demás (windows11/*, ios/*, etc.) igual se copian por includeAssets.
        icons: [
          // Android (recomendados para instalación)
          { src: '/android/android-launchericon-192-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/android/android-launchericon-512-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },

          // iOS (Safari usa apple-touch-icon; dejamos también aquí 180x180)
          { src: '/ios/180.png', sizes: '180x180', type: 'image/png' },

          // Opcional: algún size adicional
          { src: '/ios/192.png', sizes: '192x192', type: 'image/png' }
        ]
      },

      // Caché básico de Workbox para que funcione offline
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true
      }
    })
  ]
})
