<script setup lang="ts">
import {
  Activity,
  AlertTriangle,
  Clock,
  Truck,
} from "lucide-vue-next";
import { computed } from "vue";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

const donutCircumference = 2 * Math.PI * 17;
const donutOffset = computed(() => {
  const pct = Math.min(100, Math.max(0, store.metrics.dockUtilizationPct));
  return donutCircumference * (1 - pct / 100);
});
</script>

<template>
  <section class="space-y-3">
    <!-- Compact Reference-Matched Diagonal Blend Hero Banner -->
    <div class="relative overflow-hidden rounded-2xl border border-slate-300/60 bg-gradient-to-r from-[#132645] via-[#274675] to-[#7492B8] text-white shadow-xs">
      <!-- Right Bright Architectural Freight Hub Image with Clean Angled Glass Transition -->
      <div class="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] lg:block">
        <img
          src="/images/hub-frankfurt-yard.jpg"
          alt="Frankfurt Freight Hub Tor R1-R8"
          class="h-full w-full object-cover object-center"
        />
        <!-- Crisp Diagonal Blue-Steel Blend Leaving Warehouse Bright & Daylight Clear -->
        <div
          class="absolute inset-0"
          style="
            background: linear-gradient(
              108deg,
              #1c355e 4%,
              rgba(38, 69, 117, 0.92) 22%,
              rgba(96, 128, 168, 0.35) 40%,
              rgba(255, 255, 255, 0) 58%
            );
          "
        />
        <!-- Subtle Diagonal Glass Streak matching High-Tech Mockup -->
        <div
          class="absolute inset-y-0 left-[20%] w-16 -skew-x-12 bg-gradient-to-r from-white/0 via-white/15 to-white/0"
        />
      </div>

      <!-- Content Overlay -->
      <div class="relative z-10 flex flex-col justify-between gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4">
        <!-- 4-Step Inline Journey Track -->
        <div class="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          <button
            v-for="(step, idx) in store.t.hero.steps"
            :key="step.title"
            type="button"
            class="group inline-flex items-center gap-1.5 text-left transition-colors"
            @click="store.activeJourneyStep = idx"
          >
            <span
              class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all"
              :class="
                store.activeJourneyStep === idx
                  ? 'border-sky-300 bg-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.9)]'
                  : 'border-slate-300/60 bg-slate-900/35 group-hover:border-white'
              "
            >
              <span
                v-if="store.activeJourneyStep === idx"
                class="h-1.5 w-1.5 rounded-full bg-white"
              />
            </span>
            <span
              class="text-xs tracking-tight drop-shadow-xs"
              :class="
                store.activeJourneyStep === idx
                  ? 'font-semibold text-white'
                  : 'font-medium text-slate-200/90 group-hover:text-white'
              "
            >
              {{ step.title }}
            </span>
            <span
              v-if="idx < store.t.hero.steps.length - 1"
              class="hidden h-px w-5 bg-slate-300/40 xl:inline-block"
            />
          </button>
        </div>

        <!-- Headline & Gateway Pill -->
        <div class="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <div class="max-w-xl space-y-1">
            <h1
              class="font-display font-bold tracking-tight text-white drop-shadow-xs"
              :class="store.ergonomyMode === 'terminal' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-[22px]'"
            >
              {{ store.t.hero.title }}
            </h1>
            <p class="text-xs leading-relaxed text-slate-100/90">
              {{ store.t.hero.subtitle }}
            </p>
          </div>

          <div class="flex items-center gap-2 self-start lg:self-end">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-950/70 px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-xs">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              FRA-SÜD GATEWAY
            </span>
            <span class="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-emerald-200 ring-1 ring-emerald-400/50 backdrop-blur-xs">
              <Activity class="h-3 w-3" />
              Live
            </span>
          </div>
        </div>

        <!-- Mobile / Tablet Hub Photo Strip -->
        <div class="relative mt-1 h-24 overflow-hidden rounded-xl border border-white/20 lg:hidden">
          <img
            src="/images/hub-frankfurt-yard.jpg"
            alt="Frankfurt Freight Hub Tor R1-R8"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- High-Tech 4 KPI Cards with Wide Multi-Peak Sparklines & Radial Donut -->
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <!-- KPI 1: Delayed -->
      <button
        type="button"
        data-testid="kpi-delayed"
        :class="[
          store.statusFilter === 'verspaetet'
            ? 'border-red-400 ring-2 ring-red-500/75'
            : 'border-slate-200/90 hover:border-red-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-3 text-left shadow-xs transition-all"
        @click="store.filterByStatus(store.statusFilter === 'verspaetet' ? 'alle' : 'verspaetet')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#DC2626] ring-1 ring-red-100">
              <AlertTriangle class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950">
              {{ store.metrics.delayed }}
            </span>
          </div>
          <div class="mt-1 truncate text-xs font-semibold text-slate-600">
            {{ store.t.kpis.delayed }}
          </div>
        </div>

        <svg viewBox="0 0 96 38" class="hidden h-10 w-22 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-red-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#DC2626" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#DC2626" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,32 C12,32 18,22 28,24 C38,26 42,10 52,18 C62,26 70,8 80,14 C86,18 90,22 94,16 L94,36 L2,36 Z"
            fill="url(#mf-red-grad)"
          />
          <path
            d="M2,32 C12,32 18,22 28,24 C38,26 42,10 52,18 C62,26 70,8 80,14 C86,18 90,22 94,16"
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
            ? 'border-blue-400 ring-2 ring-blue-500/75'
            : 'border-slate-200/90 hover:border-blue-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-3 text-left shadow-xs transition-all"
        @click="store.filterByStatus(store.statusFilter === 'im_hof' ? 'alle' : 'im_hof')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB] ring-1 ring-blue-100">
              <Clock class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950">
              {{ store.metrics.inYard }}
            </span>
          </div>
          <div class="mt-1 truncate text-xs font-semibold text-slate-600">
            {{ store.t.kpis.inYard }}
          </div>
        </div>

        <svg viewBox="0 0 96 38" class="hidden h-10 w-22 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-blue-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2563EB" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#2563EB" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,28 C14,24 20,30 32,20 C42,12 50,24 62,14 C72,6 82,18 94,10 L94,36 L2,36 Z"
            fill="url(#mf-blue-grad)"
          />
          <path
            d="M2,28 C14,24 20,30 32,20 C42,12 50,24 62,14 C72,6 82,18 94,10"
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
            ? 'border-emerald-400 ring-2 ring-emerald-500/75'
            : 'border-slate-200/90 hover:border-emerald-300',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        class="flex items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-3 text-left shadow-xs transition-all"
        @click="store.filterByStatus(store.statusFilter === 'an_rampe' ? 'alle' : 'an_rampe')"
      >
        <div class="min-w-0">
          <div class="flex items-center gap-2.5">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#059669] ring-1 ring-emerald-100">
              <Truck class="h-4 w-4" />
            </span>
            <span class="font-mono-tabular text-2xl font-bold text-slate-950">
              {{ store.metrics.atDock }}
            </span>
          </div>
          <div class="mt-1 truncate text-xs font-semibold text-slate-600">
            {{ store.t.kpis.atDock }}
          </div>
        </div>

        <svg viewBox="0 0 96 38" class="hidden h-10 w-22 shrink-0 sm:block" aria-hidden="true">
          <defs>
            <linearGradient id="mf-green-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#059669" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#059669" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2,30 C14,20 22,26 34,18 C44,10 56,22 68,12 C78,6 86,16 94,14 L94,36 L2,36 Z"
            fill="url(#mf-green-grad)"
          />
          <path
            d="M2,30 C14,20 22,26 34,18 C44,10 56,22 68,12 C78,6 86,16 94,14"
            fill="none"
            stroke="#059669"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <!-- KPI 4: Dock Utilization Donut + 7-Bar Histogram -->
      <button
        type="button"
        :class="store.ergonomyMode === 'terminal' ? 'border-2 border-slate-900' : 'border-slate-200/90'"
        class="flex items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-3 text-left shadow-xs transition-all hover:border-blue-300"
        @click="store.filterByStatus('alle')"
      >
        <div class="flex min-w-0 items-center gap-3">
          <svg viewBox="0 0 44 44" class="h-11 w-11 shrink-0 -rotate-90" aria-hidden="true">
            <circle
              cx="22"
              cy="22"
              r="17"
              fill="none"
              stroke="#E2E8F0"
              stroke-width="6"
            />
            <circle
              cx="22"
              cy="22"
              r="17"
              fill="none"
              stroke="#2563EB"
              stroke-width="6"
              stroke-linecap="round"
              :stroke-dasharray="donutCircumference"
              :stroke-dashoffset="donutOffset"
            />
          </svg>
          <div class="min-w-0">
            <div class="font-mono-tabular text-2xl font-bold text-slate-950">
              {{ store.metrics.dockUtilizationPct }}%
            </div>
            <div class="truncate text-xs font-semibold text-slate-600">
              {{ store.t.kpis.utilization }}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 58 34" class="hidden h-8 w-14 shrink-0 sm:block" aria-hidden="true">
          <rect x="2" y="22" width="5" height="10" rx="1.5" fill="#DBEAFE" />
          <rect x="10" y="16" width="5" height="16" rx="1.5" fill="#BFDBFE" />
          <rect x="18" y="19" width="5" height="13" rx="1.5" fill="#93C5FD" />
          <rect x="26" y="12" width="5" height="20" rx="1.5" fill="#93C5FD" />
          <rect x="34" y="15" width="5" height="17" rx="1.5" fill="#60A5FA" />
          <rect x="42" y="9" width="5" height="23" rx="1.5" fill="#3B82F6" />
          <rect x="50" y="5" width="5" height="27" rx="1.5" fill="#2563EB" />
        </svg>
      </button>
    </div>
  </section>
</template>
