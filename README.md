# MainFracht.Vue — Logistics Yard & Dock Control GUI-PoC

Production-grade **Vue 3 (`<script setup lang="ts">`) + TypeScript + Pinia + Tailwind CSS v4 + REST API** showcase built as an ergonomic dispatch workbench for the **Frankfurt South (FRA-01)** freight hub.

## Key Capabilities
- **Exception-First Control Tower**: Automatically surfaces delayed tours (`Verspätet`) above yard/scheduled traffic with clickable status KPIs and live `Tor R1–R8` occupancy telemetry.
- **Live GUI-PoC Ergonomie Mode**: Toggle instantaneously between **Disponent Classic** (high-density desktop table) and **Rampen-Terminal Touch** (48px+ touch targets & high-contrast cards for warehouse tablets).
- **Shared REST API & OpenAPI 3.1**: Strict Zod validation across `GET /api/health`, `GET /api/docks`, `GET/POST /api/shipments`, `PATCH/DELETE /api/shipments/[id]`, and `GET /api/openapi` running seamlessly on both Vite middleware and Vercel Serverless Functions.
- **Multi-Language (`DE | EN | ID`) & Legal Compliance**: Full German logistics terminology alongside English and Indonesian translations, plus `/impressum` and `/datenschutz`.
- **Automated Quality Gates**: `vue-tsc --noEmit`, ESLint (`eslint-plugin-vue`), Vitest + `@vue/test-utils`, Playwright E2E + responsive matrix (`1280px`, `768px`, `390px`), and GitHub Actions CI.

## Scripts
```bash
npm run dev        # Vite dev server with live /api/* middleware
npm run typecheck  # vue-tsc --noEmit
npm run lint       # ESLint check across src/, api/, e2e/
npm run test       # Vitest unit & Vue component suite
npm run build      # Typecheck + production Vite bundle
npm run test:e2e   # Playwright end-to-end & viewport overflow verification
```

© 2026 [devdivo.my.id](https://devdivo.my.id) • Support: `divo732@gmail.com`
