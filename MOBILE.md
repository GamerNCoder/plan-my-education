# Web → native mobile

Wizard + tag scoring in `src/App.tsx`. Extract **`buildPlan` / question data** into `src/lib/education.ts` for reuse in Expo `FlatList` steps and the same outcome text.

## PWA

**vite-plugin-pwa** registers a Workbox service worker (auto-update on deploy). Light-themed standalone install via `manifest.webmanifest`.
