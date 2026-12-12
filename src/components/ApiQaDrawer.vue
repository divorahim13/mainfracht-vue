<script setup lang="ts">
import { Activity, CheckCircle2, FileCode2, RefreshCw, X } from "lucide-vue-next";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.isApiDrawerOpen"
      class="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
      @click.self="store.isApiDrawerOpen = false"
    >
      <aside
        role="dialog"
        aria-modal="true"
        :aria-label="store.t.apiDrawer.title"
        data-testid="api-qa-drawer"
        class="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
      >
        <div class="flex items-center justify-between border-b border-slate-200 bg-[#0B192C] px-5 py-4 text-white">
          <div>
            <h2 class="font-display text-base font-bold">{{ store.t.apiDrawer.title }}</h2>
            <p class="text-xs text-slate-300">{{ store.t.apiDrawer.subtitle }}</p>
          </div>
          <button
            type="button"
            data-testid="close-api-drawer"
            class="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
            @click="store.isApiDrawerOpen = false"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <div class="space-y-5 p-5">
          <!-- Health & Spec Probe Buttons -->
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div class="mb-3 flex items-center justify-between">
              <span class="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Activity class="h-4 w-4 text-emerald-600" />
                {{ store.t.apiDrawer.healthCard }}
              </span>
              <span class="rounded bg-emerald-100 px-2 py-0.5 font-mono-tabular text-[11px] font-bold text-emerald-800">
                HTTP 200
              </span>
            </div>

            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="run-healthcheck-btn"
                class="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                @click="store.checkHealth()"
              >
                <RefreshCw class="h-3.5 w-3.5" />
                <span>{{ store.t.apiDrawer.runHealthCheck }}</span>
              </button>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                @click="store.loadYardData()"
              >
                <span>{{ store.t.apiDrawer.triggerSampleGet }}</span>
              </button>
              <button
                type="button"
                data-testid="fetch-openapi-btn"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                @click="store.fetchOpenApiSpec()"
              >
                <FileCode2 class="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>{{ store.t.apiDrawer.openSpecBtn }}</span>
              </button>
            </div>

            <pre
              v-if="store.lastHealth"
              data-testid="health-json-preview"
              class="mt-3 overflow-x-auto rounded-lg bg-[#0B192C] p-3 font-mono-tabular text-[11px] text-emerald-300"
            >{{ JSON.stringify(store.lastHealth, null, 2) }}</pre>

            <pre
              v-if="store.openApiSpec"
              class="mt-3 max-h-48 overflow-auto rounded-lg bg-[#0B192C] p-3 font-mono-tabular text-[11px] text-sky-300"
            >{{ JSON.stringify(store.openApiSpec, null, 2) }}</pre>
          </div>

          <!-- QA Matrix -->
          <div class="rounded-xl border border-slate-200 bg-white p-4">
            <h3 class="mb-2.5 text-xs font-bold tracking-wider text-slate-600 uppercase">
              {{ store.t.apiDrawer.qaMatrixTitle }}
            </h3>
            <ul class="space-y-2 text-xs text-slate-700">
              <li class="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span class="flex items-center gap-2 font-medium">
                  <CheckCircle2 class="h-4 w-4 text-emerald-600" />
                  TypeScript Strict + Vue TSC
                </span>
                <span class="font-mono-tabular font-semibold text-emerald-700">vue-tsc</span>
              </li>
              <li class="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span class="flex items-center gap-2 font-medium">
                  <CheckCircle2 class="h-4 w-4 text-emerald-600" />
                  Vitest Unit + Vue Component Suite
                </span>
                <span class="font-mono-tabular font-semibold text-emerald-700">@vue/test-utils</span>
              </li>
              <li class="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span class="flex items-center gap-2 font-medium">
                  <CheckCircle2 class="h-4 w-4 text-emerald-600" />
                  Playwright E2E + Responsive Matrix
                </span>
                <span class="font-mono-tabular font-semibold text-emerald-700">1280 / 768 / 390</span>
              </li>
              <li class="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span class="flex items-center gap-2 font-medium">
                  <CheckCircle2 class="h-4 w-4 text-emerald-600" />
                  Zod REST Contract Validation
                </span>
                <span class="font-mono-tabular font-semibold text-emerald-700">OpenAPI 3.1</span>
              </li>
            </ul>
          </div>

          <!-- Live HTTP Audit Stream -->
          <div>
            <h3 class="mb-2 text-xs font-bold tracking-wider text-slate-600 uppercase">
              {{ store.t.apiDrawer.auditLogTitle }}
            </h3>
            <div
              v-if="store.auditLog.length === 0"
              class="rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500"
            >
              {{ store.t.apiDrawer.noCallsYet }}
            </div>
            <ul v-else class="space-y-1.5">
              <li
                v-for="entry in store.auditLog"
                :key="entry.id"
                class="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono-tabular text-[11px]"
              >
                <div class="min-w-0 truncate">
                  <span
                    class="mr-2 rounded px-1.5 py-0.5 font-bold"
                    :class="
                      entry.method === 'GET'
                        ? 'bg-sky-100 text-sky-800'
                        : entry.method === 'POST'
                          ? 'bg-emerald-100 text-emerald-800'
                          : entry.method === 'PATCH'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                    "
                  >
                    {{ entry.method }}
                  </span>
                  <span class="text-slate-900">{{ entry.path }}</span>
                </div>
                <div class="flex shrink-0 items-center gap-2">
                  <span
                    class="font-bold"
                    :class="entry.status < 400 ? 'text-emerald-700' : 'text-red-600'"
                  >
                    {{ entry.status }}
                  </span>
                  <span class="text-slate-500">{{ entry.latencyMs }}ms</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
