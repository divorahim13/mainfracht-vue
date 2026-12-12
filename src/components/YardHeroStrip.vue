<script setup lang="ts">
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Gauge,
  Plus,
  TerminalSquare,
  Truck,
} from "lucide-vue-next";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
</script>

<template>
  <section class="space-y-4">
    <!-- Hero Context Strip with Frankfurt Yard Photo -->
    <div
      class="overflow-hidden rounded-2xl border bg-white shadow-xs"
      :class="store.ergonomyMode === 'terminal' ? 'border-2 border-slate-900' : 'border-slate-200'"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="flex flex-col justify-between p-5 sm:p-6 lg:col-span-8">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D4ED8] ring-1 ring-blue-200">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {{ store.t.hero.badge }}
              </span>
              <span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 font-mono-tabular text-xs font-medium text-slate-700">
                {{ store.t.hubLocation }}
              </span>
            </div>

            <h1
              class="font-display font-bold tracking-tight text-slate-950"
              :class="store.ergonomyMode === 'terminal' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'"
            >
              {{ store.t.hero.title }}
            </h1>
            <p class="max-w-3xl text-sm leading-relaxed text-slate-600">
              {{ store.t.hero.subtitle }}
            </p>
          </div>

          <!-- Action Buttons + Ergonomy Hint -->
          <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div class="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="new-shipment-btn"
                class="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                :class="store.ergonomyMode === 'terminal' ? 'min-h-12 px-5 text-base' : 'px-4 py-2.5 text-sm'"
                @click="store.isCreateModalOpen = true"
              >
                <Plus class="h-4 w-4" />
                <span>{{ store.t.hero.newShipmentBtn }}</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                :class="store.ergonomyMode === 'terminal' ? 'min-h-12 px-4 text-base' : 'px-4 py-2.5 text-sm'"
                @click="store.isApiDrawerOpen = true"
              >
                <TerminalSquare class="h-4 w-4 text-[#1D4ED8]" />
                <span>{{ store.t.hero.openApiBtn }}</span>
              </button>
            </div>

            <p class="text-xs font-medium text-slate-500">
              {{
                store.ergonomyMode === "terminal"
                  ? store.t.ergonomy.terminalHint
                  : store.t.ergonomy.dispatcherHint
              }}
            </p>
          </div>
        </div>

        <!-- Architectural Freight Facility Image -->
        <div class="relative min-h-44 border-t border-slate-200 bg-slate-100 lg:col-span-4 lg:border-t-0 lg:border-l">
          <img
            src="/images/hub-frankfurt-yard.jpg"
            alt="Frankfurt Freight Hub Tor R1-R8"
            class="h-full w-full object-cover"
          />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/85 via-[#0B192C]/45 to-transparent p-4 text-white">
            <div class="flex items-center justify-between text-xs">
              <span class="font-mono-tabular font-semibold tracking-wide text-sky-300">
                FRA-SÜD GATEWAY
              </span>
              <span class="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-emerald-200 ring-1 ring-emerald-400/40">
                <Activity class="h-3 w-3" />
                REST LIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive 4-Step GUI-PoC Journey Strip -->
      <div class="border-t border-slate-200 bg-slate-50/90 px-4 py-3 sm:px-6">
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-semibold tracking-wider text-slate-600 uppercase">
            {{ store.t.hero.journeyTitle }}
          </span>
        </div>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <button
            v-for="(step, idx) in store.t.hero.steps"
            :key="step.title"
            type="button"
            class="flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all"
            :class="
              store.activeJourneyStep === idx
                ? 'border-[#1D4ED8] bg-white shadow-xs ring-1 ring-blue-100'
                : 'border-slate-200 bg-white/70 hover:bg-white'
            "
            @click="store.activeJourneyStep = idx"
          >
            <CheckCircle2
              class="mt-0.5 h-4 w-4 shrink-0"
              :class="store.activeJourneyStep === idx ? 'text-[#1D4ED8]' : 'text-slate-400'"
            />
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900">{{ step.title }}</div>
              <div class="text-[11px] leading-snug text-slate-600">{{ step.desc }}</div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Exception-First Clickable KPI Cards -->
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <button
        type="button"
        data-testid="kpi-delayed"
        class="flex flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-xs transition-all hover:border-red-300"
        :class="[
          store.statusFilter === 'verspaetet' ? 'ring-2 ring-red-500 border-red-400' : 'border-slate-200',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        @click="store.filterByStatus(store.statusFilter === 'verspaetet' ? 'alle' : 'verspaetet')"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-600">{{ store.t.kpis.delayed }}</span>
          <span class="rounded-lg bg-red-50 p-1.5 text-[#DC2626]">
            <AlertTriangle class="h-4 w-4" />
          </span>
        </div>
        <div class="mt-2 font-mono-tabular text-2xl font-bold text-[#DC2626] sm:text-3xl">
          {{ store.metrics.delayed }}
        </div>
        <div class="mt-1 text-xs text-slate-500">{{ store.t.kpis.delayedSub }}</div>
      </button>

      <button
        type="button"
        data-testid="kpi-inyard"
        class="flex flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-xs transition-all hover:border-amber-300"
        :class="[
          store.statusFilter === 'im_hof' ? 'ring-2 ring-amber-500 border-amber-400' : 'border-slate-200',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        @click="store.filterByStatus(store.statusFilter === 'im_hof' ? 'alle' : 'im_hof')"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-600">{{ store.t.kpis.inYard }}</span>
          <span class="rounded-lg bg-amber-50 p-1.5 text-[#D97706]">
            <Clock class="h-4 w-4" />
          </span>
        </div>
        <div class="mt-2 font-mono-tabular text-2xl font-bold text-slate-900 sm:text-3xl">
          {{ store.metrics.inYard }}
        </div>
        <div class="mt-1 text-xs text-slate-500">{{ store.t.kpis.inYardSub }}</div>
      </button>

      <button
        type="button"
        data-testid="kpi-atdock"
        class="flex flex-col justify-between rounded-2xl border bg-white p-4 text-left shadow-xs transition-all hover:border-emerald-300"
        :class="[
          store.statusFilter === 'an_rampe' ? 'ring-2 ring-emerald-500 border-emerald-400' : 'border-slate-200',
          store.ergonomyMode === 'terminal' ? 'border-2' : '',
        ]"
        @click="store.filterByStatus(store.statusFilter === 'an_rampe' ? 'alle' : 'an_rampe')"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-600">{{ store.t.kpis.atDock }}</span>
          <span class="rounded-lg bg-emerald-50 p-1.5 text-[#059669]">
            <Truck class="h-4 w-4" />
          </span>
        </div>
        <div class="mt-2 font-mono-tabular text-2xl font-bold text-[#059669] sm:text-3xl">
          {{ store.metrics.atDock }}
        </div>
        <div class="mt-1 text-xs text-slate-500">{{ store.t.kpis.atDockSub }}</div>
      </button>

      <button
        type="button"
        class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition-all hover:border-blue-300"
        :class="store.ergonomyMode === 'terminal' ? 'border-2' : ''"
        @click="store.filterByStatus('alle')"
      >
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-600">{{ store.t.kpis.utilization }}</span>
          <span class="rounded-lg bg-blue-50 p-1.5 text-[#1D4ED8]">
            <Gauge class="h-4 w-4" />
          </span>
        </div>
        <div class="mt-2 font-mono-tabular text-2xl font-bold text-[#1D4ED8] sm:text-3xl">
          {{ store.metrics.dockUtilizationPct }}%
        </div>
        <div class="mt-1 text-xs text-slate-500">{{ store.t.kpis.utilizationSub }}</div>
      </button>
    </div>
  </section>
</template>
