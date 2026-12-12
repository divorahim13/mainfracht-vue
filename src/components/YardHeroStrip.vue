<script setup lang="ts">
import {
  Activity,
  AlertTriangle,
  Clock,
  Plus,
  Truck,
} from "lucide-vue-next";
import { computed } from "vue";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

const donutCircumference = 2 * Math.PI * 18;
const donutOffset = computed(() => {
  const pct = Math.min(100, Math.max(0, store.metrics.dockUtilizationPct));
  return donutCircumference * (1 - pct / 100);
});
</script>

<template>
  <section class="space-y-4">
    <!-- Angled Dark-Navy Hero Control Banner + Inline 4-Step User-Journey -->
    <div class="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1B35] text-white shadow-sm">
      <!-- Right Architectural Freight Facility Image + Diagonal Dark Gradient Blend -->
      <div class="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <img
          src="/images/hub-frankfurt-yard.jpg"
          alt="Frankfurt Freight Hub Tor R1-R8"
          class="h-full w-full object-cover object-center opacity-90"
        />
        <div
          class="absolute inset-0"
          style="
            background: linear-gradient(
              105deg,
              #0d1b35 8%,
              rgba(13, 27, 53, 0.88) 28%,
              rgba(13, 27, 53, 0.25) 62%,
              rgba(13, 27, 53, 0.1) 100%
            );
          "
        />
      </div>

      <!-- Content Overlay -->
      <div class="relative z-10 flex flex-col justify-between gap-4 p-4 sm:p-6">
        <!-- 4-Step Horizontal GUI-PoC Journey Strip -->
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 pb-3">
          <button
            v-for="(step, idx) in store.t.hero.steps"
            :key="step.title"
            type="button"
            class="group inline-flex items-center gap-2 text-left transition-colors"
            @click="store.activeJourneyStep = idx"
          >
            <span
              class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all"
              :class="
                store.activeJourneyStep === idx
                  ? 'border-sky-300 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                  : 'border-slate-500 bg-slate-900/60 group-hover:border-sky-400'
              "
            >
              <span
                v-if="store.activeJourneyStep === idx"
                class="h-1.5 w-1.5 rounded-full bg-white"
              />
            </span>
            <span
              class="text-xs font-medium tracking-tight"
              :class="
                store.activeJourneyStep === idx
                  ? 'font-semibold text-white'
                  : 'text-slate-300 group-hover:text-white'
              "
            >
              {{ step.title }}
            </span>
            <span
              v-if="idx < store.t.hero.steps.length - 1"
              class="hidden h-px w-6 bg-slate-600/80 xl:inline-block"
            />
          </button>
        </div>

        <!-- Headline + Actions + Live Gateway Badge -->
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div class="max-w-2xl space-y-2">
            <h1
              class="font-display font-bold tracking-tight text-white"
              :class="store.ergonomyMode === 'terminal' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'"
            >
              {{ store.t.hero.title }}
            </h1>
            <p class="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {{ store.t.hero.subtitle }}
            </p>
            <div class="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                data-testid="new-shipment-btn"
                class="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] font-semibold text-white shadow-xs transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                :class="store.ergonomyMode === 'terminal' ? 'min-h-12 px-4 text-sm' : 'px-3.5 py-2 text-xs'"
                @click="store.isCreateModalOpen = true"
              >
                <Plus class="h-4 w-4" />
                <span>{{ store.t.hero.newShipmentBtn }}</span>
              </button>

              <span class="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-sky-200 ring-1 ring-white/15">
                {{
                  store.ergonomyMode === "terminal"
                    ? store.t.ergonomy.terminalHint
                    : store.t.ergonomy.dispatcherHint
                }}
              </span>
            </div>
          </div>

          <div class="flex items-center gap-2 self-start lg:self-end">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 font-mono-tabular text-[11px] font-semibold text-slate-100 ring-1 ring-white/15 backdrop-blur-xs">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              FRA-SÜD GATEWAY
            </span>
            <span class="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/40 backdrop-blur-xs">
              <Activity class="h-3 w-3" />
              Live
            </span>
          </div>
        </div>

        <!-- Mobile / Tablet Hub Photo Strip -->
        <div class="relative h-28 overflow-hidden rounded-xl border border-white/15 lg:hidden">
          <img
            src="/images/hub-frankfurt-yard.jpg"
            alt="Frankfurt Freight Hub Tor R1-R8"
            class="h-full w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0D1B35]/70 via-transparent to-transparent" />
        </div>
      </div>
    </div>

    <!-- High-Tech 4 KPI Cards with Micro Sparklines & Radial Donut -->
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <!-- KPI 1: Delayed -->
      <button
        type="button"
        data-testid="kpi-delayed"
        :class="[
          store.statusFilter === 'verspaetet'
            ? 'border-red-400 ring-2 ring-red-500/80'
            : 'border-slate-200/90 hover:border-red-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-2xl border bg-white p-3.5 text-left shadow-xs transition-all sm:p-4"
        @click="store.filterByStatus(store.statusFilter === 'verspaetet' ? 'alle' : 'verspaetet')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626] ring-1 ring-red-100">
              <AlertTriangle class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950 sm:text-3xl">
              {{ store.metrics.delayed }}
            </span>
          </div>
          <div class="mt-2 truncate text-xs font-semibold text-slate-700">
            {{ store.t.kpis.delayed }}
          </div>
        </div>

        <!-- Crimson Trend Sparkline -->
        <svg viewBox="0 0 68 32" class="hidden h-9 w-16 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-red-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#DC2626" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#DC2626" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,24 Q12,24 18,16 T34,20 T50,10 T66,18 L66,30 L2,30 Z"
            fill="url(#mf-red-grad)"
          />
          <path
            d="M2,24 Q12,24 18,16 T34,20 T50,10 T66,18"
            fill="none"
            stroke="#DC2626"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <!-- KPI 2: In Yard -->
      <button
        type="button"
        data-testid="kpi-inyard"
        :class="[
          store.statusFilter === 'im_hof'
            ? 'border-blue-400 ring-2 ring-blue-500/80'
            : 'border-slate-200/90 hover:border-blue-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-2xl border bg-white p-3.5 text-left shadow-xs transition-all sm:p-4"
        @click="store.filterByStatus(store.statusFilter === 'im_hof' ? 'alle' : 'im_hof')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] ring-1 ring-blue-100">
              <Clock class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950 sm:text-3xl">
              {{ store.metrics.inYard }}
            </span>
          </div>
          <div class="mt-2 truncate text-xs font-semibold text-slate-700">
            {{ store.t.kpis.inYard }}
          </div>
        </div>

        <!-- Cobalt Blue Trend Sparkline -->
        <svg viewBox="0 0 68 32" class="hidden h-9 w-16 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-blue-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2563EB" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#2563EB" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,22 Q14,26 22,18 T40,14 T54,20 T66,12 L66,30 L2,30 Z"
            fill="url(#mf-blue-grad)"
          />
          <path
            d="M2,22 Q14,26 22,18 T40,14 T54,20 T66,12"
            fill="none"
            stroke="#2563EB"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <!-- KPI 3: Active at Dock -->
      <button
        type="button"
        data-testid="kpi-atdock"
        :class="[
          store.statusFilter === 'an_rampe'
            ? 'border-emerald-400 ring-2 ring-emerald-500/80'
            : 'border-slate-200/90 hover:border-emerald-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-2xl border bg-white p-3.5 text-left shadow-xs transition-all sm:p-4"
        @click="store.filterByStatus(store.statusFilter === 'an_rampe' ? 'alle' : 'an_rampe')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#059669] ring-1 ring-emerald-100">
              <Truck class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950 sm:text-3xl">
              {{ store.metrics.atDock }}
            </span>
          </div>
          <div class="mt-2 truncate text-xs font-semibold text-slate-700">
            {{ store.t.kpis.atDock }}
          </div>
        </div>

        <!-- Emerald Trend Sparkline -->
        <svg viewBox="0 0 68 32" class="hidden h-9 w-16 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-green-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#059669" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#059669" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,26 Q14,16 24,20 T44,12 T66,18 L66,30 L2,30 Z"
            fill="url(#mf-green-grad)"
          />
          <path
            d="M2,26 Q14,16 24,20 T44,12 T66,18"
            fill="none"
            stroke="#059669"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <!-- KPI 4: Dock Utilization Donut + Histogram -->
      <button
        type="button"
        :class="store.ergonomyMode === 'terminal' ? 'border-2 border-slate-900' : 'border-slate-200/90'"
        class="flex items-center justify-between gap-2 rounded-2xl border bg-white p-3.5 text-left shadow-xs transition-all hover:border-blue-300 sm:p-4"
        @click="store.filterByStatus('alle')"
      >
        <div class="flex min-w-0 items-center gap-3">
          <!-- Dynamic Radial Donut Ring -->
          <svg viewBox="0 0 44 44" class="h-11 w-11 shrink-0 -rotate-90" aria-hidden="true">
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#E2E8F0"
              stroke-width="5"
            />
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#2563EB"
              stroke-width="5"
              stroke-linecap="round"
              :stroke-dasharray="donutCircumference"
              :stroke-dashoffset="donutOffset"
            />
          </svg>
          <div class="min-w-0">
            <div class="font-mono-tabular text-2xl font-bold text-slate-950 sm:text-3xl">
              {{ store.metrics.dockUtilizationPct }}%
            </div>
            <div class="mt-0.5 truncate text-xs font-semibold text-slate-700">
              {{ store.t.kpis.utilization }}
            </div>
          </div>
        </div>

        <!-- Mini Blue Bar Chart -->
        <svg viewBox="0 0 46 28" class="hidden h-7 w-12 shrink-0 text-blue-200 sm:block" aria-hidden="true">
          <rect x="2" y="16" width="5" height="10" rx="1.5" fill="currentColor" />
          <rect x="10" y="10" width="5" height="16" rx="1.5" fill="#93C5FD" />
          <rect x="18" y="13" width="5" height="13" rx="1.5" fill="currentColor" />
          <rect x="26" y="6" width="5" height="20" rx="1.5" fill="#60A5FA" />
          <rect x="34" y="9" width="5" height="17" rx="1.5" fill="#2563EB" />
        </svg>
      </button>
    </div>
  </section>
</template>
