<script setup lang="ts">
import {
  Activity,
  ExternalLink,
  Monitor,
  RotateCcw,
  TabletSmartphone,
} from "lucide-vue-next";
import type { Lang } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
const languages: Lang[] = ["de", "en", "id"];
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0B192C] text-white shadow-sm">
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
      <RouterLink to="/" class="flex items-center gap-3 focus:outline-none">
        <img
          src="/images/brand-mainfracht.jpg"
          alt="MainFracht Vue Emblem"
          class="h-9 w-9 shrink-0 rounded-lg border border-slate-700 object-cover"
        />
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              MainFracht<span class="text-sky-400">.Vue</span>
            </span>
            <span class="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono-tabular text-[11px] font-medium text-sky-300 sm:inline-block">
              FRA-01
            </span>
          </div>
          <p class="truncate text-xs text-slate-300">
            {{ store.t.brandTagline }}
          </p>
        </div>
      </RouterLink>

      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
        <!-- Ergonomy Mode Switcher -->
        <div
          role="group"
          :aria-label="store.t.ergonomy.label"
          class="flex items-center rounded-lg border border-slate-700 bg-slate-900/90 p-0.5"
        >
          <button
            type="button"
            data-testid="mode-dispatcher"
            :aria-pressed="store.ergonomyMode === 'dispatcher'"
            :class="
              store.ergonomyMode === 'dispatcher'
                ? 'bg-[#1D4ED8] text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            "
            class="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
            @click="store.setErgonomyMode('dispatcher')"
          >
            <Monitor class="h-3.5 w-3.5 shrink-0" />
            <span class="hidden sm:inline">{{ store.t.ergonomy.dispatcher }}</span>
            <span class="sm:hidden">PC</span>
          </button>
          <button
            type="button"
            data-testid="mode-terminal"
            :aria-pressed="store.ergonomyMode === 'terminal'"
            :class="
              store.ergonomyMode === 'terminal'
                ? 'bg-[#1D4ED8] text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            "
            class="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
            @click="store.setErgonomyMode('terminal')"
          >
            <TabletSmartphone class="h-3.5 w-3.5 shrink-0" />
            <span class="hidden sm:inline">{{ store.t.ergonomy.terminal }}</span>
            <span class="sm:hidden">Touch</span>
          </button>
        </div>

        <!-- REST API & QA Drawer Toggle -->
        <button
          type="button"
          data-testid="open-api-drawer"
          class="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-100 transition-colors hover:border-sky-500/60 hover:bg-slate-800 sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs"
          @click="store.isApiDrawerOpen = true"
        >
          <Activity class="h-3.5 w-3.5 text-emerald-400" />
          <span class="hidden md:inline">{{ store.t.nav.apiInspector }}</span>
          <span class="md:hidden">API</span>
          <span
            v-if="store.auditLog.length > 0"
            class="rounded-full bg-emerald-500/20 px-1.5 py-0.2 font-mono-tabular text-[10px] text-emerald-300"
          >
            {{ store.auditLog.length }}
          </span>
        </button>

        <!-- Language Switcher DE / EN / ID -->
        <div
          role="group"
          aria-label="Language switcher"
          class="flex items-center rounded-lg border border-slate-700 bg-slate-900/90 p-0.5"
        >
          <button
            v-for="code in languages"
            :key="code"
            type="button"
            :data-testid="`lang-${code}`"
            :aria-pressed="store.lang === code"
            :class="
              store.lang === code
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            "
            class="rounded px-1.5 py-1 font-mono-tabular text-[11px] font-semibold uppercase transition-colors sm:px-2 sm:text-xs"
            @click="store.lang = code"
          >
            {{ code }}
          </button>
        </div>

        <!-- Reset Demo -->
        <button
          type="button"
          data-testid="reset-demo-btn"
          :title="store.t.nav.resetDemo"
          class="flex items-center gap-1 rounded-lg border border-slate-700 px-2 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800 sm:px-2.5 sm:py-1.5 sm:text-xs"
          @click="store.resetDemo()"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span class="hidden lg:inline">{{ store.t.nav.resetDemo }}</span>
        </button>

        <!-- Portfolio Brand Backlink -->
        <a
          href="https://devdivo.my.id"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-500/10 px-2.5 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-500/20 xl:flex"
        >
          <span>{{ store.t.nav.portfolio }}</span>
          <ExternalLink class="h-3 w-3" />
        </a>
      </div>
    </div>
  </header>
</template>
