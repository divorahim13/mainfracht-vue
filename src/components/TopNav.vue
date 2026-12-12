<script setup lang="ts">
import {
  Activity,
  ExternalLink,
  MapPin,
  Menu,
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
  <header class="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0E1A30] text-white shadow-xs">
    <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
      <!-- Left: Mobile Sidebar Toggle + Hub Location Pill -->
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          data-testid="mobile-menu-btn"
          aria-label="Toggle navigation"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/70 text-slate-200 hover:bg-slate-800 lg:hidden"
          @click="store.isMobileSidebarOpen = true"
        >
          <Menu class="h-4 w-4" />
        </button>

        <div class="flex items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/60 px-3 py-1.5">
          <MapPin class="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <div class="leading-tight">
            <div class="flex items-center gap-1.5 text-xs font-semibold text-white">
              <span>Hub Frankfurt,</span>
              <span class="font-mono-tabular text-sky-300">FRA-01</span>
            </div>
            <p class="hidden text-[10px] text-slate-400 sm:block">
              {{ store.t.brandTagline }}
            </p>
          </div>
        </div>
      </div>

      <!-- Right Controls -->
      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
        <!-- Ergonomy Mode Switcher -->
        <div
          role="group"
          :aria-label="store.t.ergonomy.label"
          class="flex items-center rounded-lg border border-slate-700/90 bg-slate-900/90 p-0.5"
        >
          <button
            type="button"
            data-testid="mode-dispatcher"
            :aria-pressed="store.ergonomyMode === 'dispatcher'"
            :class="
              store.ergonomyMode === 'dispatcher'
                ? 'bg-[#2563EB] text-white shadow-xs'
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
                ? 'bg-[#2563EB] text-white shadow-xs'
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

        <!-- REST-API: OK Green Live Pill -->
        <button
          type="button"
          data-testid="open-api-drawer"
          class="flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20 sm:py-1.5 sm:text-xs"
          @click="store.isApiDrawerOpen = true"
        >
          <span class="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
          <span class="hidden md:inline">{{ store.t.nav.apiOkPill }}</span>
          <span class="md:hidden">API</span>
          <Activity class="h-3.5 w-3.5 text-emerald-400" />
        </button>

        <!-- Language Switcher DE / EN / ID -->
        <div
          role="group"
          aria-label="Language switcher"
          class="flex items-center rounded-lg border border-slate-700/90 bg-slate-900/90 p-0.5"
        >
          <button
            v-for="code in languages"
            :key="code"
            type="button"
            :data-testid="`lang-${code}`"
            :aria-pressed="store.lang === code"
            :class="
              store.lang === code
                ? 'bg-[#2563EB] text-white'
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
          class="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/60 px-2 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800 sm:px-2.5 sm:py-1.5 sm:text-xs"
          @click="store.resetDemo()"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          <span class="hidden xl:inline">{{ store.t.nav.resetDemo }}</span>
        </button>

        <!-- Portfolio Identity Pill -->
        <a
          href="https://devdivo.my.id"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors hover:border-sky-500/60 hover:bg-slate-800 xl:flex"
        >
          <span class="flex h-5 w-5 items-center justify-center rounded-full bg-slate-700 font-mono-tabular text-[10px] font-bold text-sky-300">
            DR
          </span>
          <span>devdivo.my.id</span>
          <ExternalLink class="h-3 w-3 text-slate-400" />
        </a>
      </div>
    </div>
  </header>
</template>
