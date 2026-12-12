<script setup lang="ts">
import { RotateCcw, ShieldCheck, X } from "lucide-vue-next";
import type { Lang } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
const languages: Lang[] = ["de", "en", "id"];
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.isSettingsDrawerOpen"
      class="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
      @click.self="store.isSettingsDrawerOpen = false"
    >
      <aside
        role="dialog"
        aria-modal="true"
        :aria-label="store.t.sidebar.settings"
        data-testid="settings-drawer"
        class="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
      >
        <div>
          <div class="flex items-center justify-between border-b border-slate-200 bg-[#0B1528] px-5 py-4 text-white">
            <div>
              <p class="font-mono-tabular text-xs font-semibold text-sky-300">MainFracht.Vue</p>
              <h2 class="font-display text-base font-bold">{{ store.t.sidebar.settings }}</h2>
            </div>
            <button
              type="button"
              class="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
              @click="store.isSettingsDrawerOpen = false"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <div class="space-y-5 p-5">
            <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div class="mb-2 text-xs font-bold text-slate-700 uppercase">
                {{ store.t.ergonomy.label }}
              </div>
              <div class="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  :class="
                    store.ergonomyMode === 'dispatcher'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'border border-slate-300 bg-white text-slate-800'
                  "
                  class="rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                  @click="store.setErgonomyMode('dispatcher')"
                >
                  {{ store.t.ergonomy.dispatcher }}
                </button>
                <button
                  type="button"
                  :class="
                    store.ergonomyMode === 'terminal'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'border border-slate-300 bg-white text-slate-800'
                  "
                  class="rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                  @click="store.setErgonomyMode('terminal')"
                >
                  {{ store.t.ergonomy.terminal }}
                </button>
              </div>
            </div>

            <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div class="mb-2 text-xs font-bold text-slate-700 uppercase">Sprache / Language</div>
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="code in languages"
                  :key="code"
                  type="button"
                  :class="
                    store.lang === code
                      ? 'bg-[#0B1528] text-white'
                      : 'border border-slate-300 bg-white text-slate-800'
                  "
                  class="rounded-lg px-3 py-2 font-mono-tabular text-xs font-bold uppercase transition-colors"
                  @click="store.lang = code"
                >
                  {{ code }}
                </button>
              </div>
            </div>

            <div class="rounded-xl border border-slate-200 bg-white p-4">
              <div class="mb-2 flex items-center gap-2 text-xs font-bold text-slate-800">
                <ShieldCheck class="h-4 w-4 text-[#1D4ED8]" />
                <span>Compliance &amp; Support</span>
              </div>
              <p class="text-xs text-slate-600">{{ store.t.footer.support }}</p>
              <div class="mt-3 flex gap-3 text-xs font-semibold text-[#1D4ED8]">
                <RouterLink
                  to="/impressum"
                  class="hover:underline"
                  @click="store.isSettingsDrawerOpen = false"
                >
                  {{ store.t.nav.impressum }}
                </RouterLink>
                <RouterLink
                  to="/datenschutz"
                  class="hover:underline"
                  @click="store.isSettingsDrawerOpen = false"
                >
                  {{ store.t.nav.datenschutz }}
                </RouterLink>
              </div>
            </div>
          </div>
        </div>

        <div class="border-t border-slate-200 bg-slate-50 p-5">
          <button
            type="button"
            class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            @click="store.resetDemo(); store.isSettingsDrawerOpen = false"
          >
            <RotateCcw class="h-4 w-4" />
            <span>{{ store.t.nav.resetDemo }} FRA-01 Fixtures</span>
          </button>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
