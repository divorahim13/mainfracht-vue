<script setup lang="ts">
import {
  AlertCircle,
  ArrowRight,
  ListChecks,
  Plus,
  RotateCcw,
  Search,
  Snowflake,
  Truck,
  Zap,
} from "lucide-vue-next";
import { computed } from "vue";
import type { CargoPriority, Shipment, ShipmentStatus } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

const hasActiveFilters = computed(
  () =>
    store.statusFilter !== "alle" ||
    store.priorityFilter !== "alle" ||
    store.zoneFilter !== "alle" ||
    store.searchQuery.trim().length > 0,
);

const statusOptions: Array<ShipmentStatus | "alle"> = [
  "alle",
  "verspaetet",
  "im_hof",
  "geplant",
  "an_rampe",
  "abgefertigt",
];

const priorityOptions: Array<CargoPriority | "alle"> = [
  "alle",
  "kuehlkette",
  "express",
  "normal",
];

function statusPillClass(status: ShipmentStatus): string {
  switch (status) {
    case "verspaetet":
      return "bg-red-50 text-[#DC2626] ring-red-200";
    case "im_hof":
      return "bg-amber-50 text-[#D97706] ring-amber-200";
    case "an_rampe":
      return "bg-emerald-50 text-[#059669] ring-emerald-200";
    case "geplant":
      return "bg-sky-50 text-[#0369A1] ring-sky-200";
    case "abgefertigt":
      return "bg-slate-100 text-slate-600 ring-slate-200";
  }
}

function canQuickAssign(shipment: Shipment): boolean {
  return shipment.status !== "abgefertigt" && !shipment.dockId;
}
</script>

<template>
  <section
    id="shipment-table-section"
    class="min-h-[340px] rounded-2xl border bg-white p-3.5 shadow-xs sm:px-4 sm:py-3.5"
    :class="store.ergonomyMode === 'terminal' ? 'border-slate-900 ring-1 ring-slate-900' : 'border-slate-200/90'"
  >
    <!-- Header Toolbar -->
    <div class="mb-3 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        <ListChecks class="h-4 w-4 text-slate-600" />
        <h2 class="font-display text-sm font-bold text-slate-950">
          {{ store.t.table.title }}
        </h2>
        <span class="rounded-full bg-slate-100 px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-slate-700">
          {{ store.filteredShipments.length }}
        </span>

        <!-- Clear Active Filter Indicator (prevents KPI filtering confusion) -->
        <button
          v-if="hasActiveFilters"
          type="button"
          data-testid="clear-filters-btn"
          class="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB] ring-1 ring-blue-200 transition-colors hover:bg-blue-100"
          @click="store.clearFilters()"
        >
          <RotateCcw class="h-3 w-3" />
          <span>{{ store.t.table.clearFilter }}</span>
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="relative min-w-48 flex-1 sm:flex-initial">
          <Search class="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            v-model="store.searchQuery"
            type="search"
            data-testid="shipment-search"
            :placeholder="store.t.table.searchPlaceholder"
            :class="store.ergonomyMode === 'terminal' ? 'min-h-12 text-base' : 'py-1.5 text-xs'"
            class="w-full rounded-lg border border-slate-300 bg-slate-50 pr-3 pl-8 text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          v-model="store.statusFilter"
          aria-label="Filter by status"
          :class="store.ergonomyMode === 'terminal' ? 'min-h-12 text-base' : 'py-1.5 text-xs'"
          class="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 font-medium text-slate-800 focus:border-[#2563EB] focus:outline-none"
        >
          <option v-for="st in statusOptions" :key="st" :value="st">
            {{ st === "alle" ? store.t.table.allStatuses : store.t.statuses[st] }}
          </option>
        </select>

        <select
          v-model="store.priorityFilter"
          aria-label="Filter by priority"
          :class="store.ergonomyMode === 'terminal' ? 'min-h-12 text-base' : 'py-1.5 text-xs'"
          class="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 font-medium text-slate-800 focus:border-[#2563EB] focus:outline-none"
        >
          <option v-for="pr in priorityOptions" :key="pr" :value="pr">
            {{ pr === "alle" ? store.t.table.allPriorities : store.t.priorities[pr] }}
          </option>
        </select>

        <button
          type="button"
          :class="[
            store.exceptionFirst
              ? 'border-blue-300 bg-blue-50 text-[#2563EB]'
              : 'border-slate-300 bg-white text-slate-700',
            store.ergonomyMode === 'terminal' ? 'min-h-12 text-sm' : 'py-1.5 text-xs',
          ]"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 font-semibold transition-colors"
          @click="store.exceptionFirst = !store.exceptionFirst"
        >
          <Zap class="h-3.5 w-3.5" />
          <span>{{ store.t.table.exceptionFirst }}</span>
        </button>

        <button
          type="button"
          data-testid="new-shipment-btn"
          :class="store.ergonomyMode === 'terminal' ? 'min-h-12 px-4 text-sm' : 'px-3 py-1.5 text-xs'"
          class="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#0B1528] font-semibold text-white transition-colors hover:bg-slate-800"
          @click="store.isCreateModalOpen = true"
        >
          <Plus class="h-3.5 w-3.5" />
          <span>{{ store.t.hero.newShipmentBtn }}</span>
        </button>
      </div>
    </div>

    <!-- Error Notice -->
    <div
      v-if="store.apiError"
      role="alert"
      class="mb-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-medium text-[#DC2626]"
    >
      <AlertCircle class="h-4 w-4 shrink-0" />
      <span>{{ store.apiError }}</span>
    </div>

    <!-- Empty State -->
    <div
      v-if="store.filteredShipments.length === 0"
      class="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500"
    >
      {{ store.t.table.noMatch }}
    </div>

    <template v-else>
      <!-- Desktop Table (Entire row clickable to inspect/edit) -->
      <div
        v-if="store.ergonomyMode === 'dispatcher'"
        class="hidden overflow-x-auto rounded-xl border border-slate-200/90 xl:block"
      >
        <table class="w-full divide-y divide-slate-200 text-left text-xs">
          <thead class="bg-slate-50 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            <tr>
              <th class="px-2.5 py-2">{{ store.t.table.columns.reference }}</th>
              <th class="px-2.5 py-2">{{ store.t.table.columns.carrierPlate }}</th>
              <th class="px-2.5 py-2">{{ store.t.table.columns.routeEta }}</th>
              <th class="px-2.5 py-2">{{ store.t.table.columns.load }}</th>
              <th class="px-2.5 py-2">{{ store.t.table.columns.status }}</th>
              <th class="px-2.5 py-2">{{ store.t.table.columns.dock }}</th>
              <th class="px-2.5 py-2 text-right">{{ store.t.table.columns.actions }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 bg-white">
            <tr
              v-for="item in store.filteredShipments"
              :key="item.id"
              :data-testid="`shipment-row-${item.id}`"
              :class="item.status === 'verspaetet' ? 'bg-red-50/45 hover:bg-red-50/75' : 'hover:bg-slate-50/90'"
              class="cursor-pointer transition-colors"
              @click="store.selectedShipmentId = item.id"
            >
              <td class="px-2.5 py-2 align-middle">
                <div class="flex items-center gap-1 whitespace-nowrap">
                  <span class="font-mono-tabular text-xs font-bold text-slate-950">
                    {{ item.reference }}
                  </span>
                  <Snowflake
                    v-if="item.priority === 'kuehlkette'"
                    class="h-3.5 w-3.5 text-sky-600"
                    :title="store.t.priorities.kuehlkette"
                  />
                  <Zap
                    v-else-if="item.priority === 'express'"
                    class="h-3.5 w-3.5 text-amber-600"
                    :title="store.t.priorities.express"
                  />
                </div>
              </td>

              <td class="max-w-44 px-2.5 py-2 align-middle">
                <div class="truncate text-xs font-semibold text-slate-900">{{ item.carrier }}</div>
                <div class="font-mono-tabular text-[11px] text-slate-500">{{ item.licensePlate }}</div>
              </td>

              <td class="max-w-64 px-2.5 py-2 align-middle">
                <div class="flex items-center gap-1 truncate text-xs text-slate-800">
                  <span class="truncate">{{ item.origin }}</span>
                  <ArrowRight class="h-3 w-3 shrink-0 text-slate-400" />
                  <span class="truncate font-medium">{{ item.destination }}</span>
                </div>
                <div class="flex items-center gap-1.5 whitespace-nowrap font-mono-tabular text-[11px] text-slate-500">
                  <span>ETA {{ item.etaTime }} ({{ item.slotWindow }})</span>
                  <span v-if="item.delayMinutes > 0" class="font-bold text-[#DC2626]">
                    +{{ item.delayMinutes }} {{ store.t.table.delayMin }}
                  </span>
                </div>
              </td>

              <td class="whitespace-nowrap px-2.5 py-2 align-middle font-mono-tabular text-xs text-slate-700">
                <div class="font-semibold">{{ item.weightTons }} t</div>
                <div class="text-[10px] text-slate-500">{{ item.pallets }} {{ store.t.table.palletsShort }}</div>
              </td>

              <td class="px-2.5 py-2 align-middle">
                <span
                  class="inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
                  :class="statusPillClass(item.status)"
                >
                  {{ store.t.statuses[item.status] }}
                </span>
              </td>

              <td class="px-2.5 py-2 align-middle">
                <span
                  v-if="item.dockId"
                  class="inline-flex items-center whitespace-nowrap rounded-md bg-[#0B1528] px-2 py-0.5 font-mono-tabular text-[11px] font-bold text-white"
                >
                  Tor {{ item.dockId }}
                </span>
                <span v-else class="text-xs text-slate-400">—</span>
              </td>

              <td class="px-2.5 py-2 text-right align-middle">
                <div class="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                  <button
                    v-if="canQuickAssign(item)"
                    type="button"
                    :data-testid="`auto-assign-${item.id}`"
                    class="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-[#2563EB] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700"
                    @click.stop="store.autoAssignDock(item)"
                  >
                    <Truck class="h-3 w-3" />
                    <span>{{ store.t.table.autoAssign }}</span>
                  </button>
                  <button
                    type="button"
                    :data-testid="`inspect-${item.id}`"
                    class="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    @click.stop="store.selectedShipmentId = item.id"
                  >
                    {{ store.t.table.inspect }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Tablet / Mobile / Terminal High-Contrast Touch Cards -->
      <div
        class="grid grid-cols-1 gap-3 md:grid-cols-2"
        :class="store.ergonomyMode === 'terminal' ? 'xl:grid-cols-2' : 'xl:hidden'"
      >
        <article
          v-for="item in store.filteredShipments"
          :key="`card-${item.id}`"
          :data-testid="`shipment-card-${item.id}`"
          :class="[
            item.status === 'verspaetet' ? 'border-red-300 bg-red-50/40' : 'border-slate-200 bg-white',
            store.ergonomyMode === 'terminal' ? 'border-slate-900 ring-1 ring-slate-900' : '',
          ]"
          class="flex flex-col justify-between rounded-xl border p-4 shadow-xs"
        >
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-mono-tabular text-base font-bold text-slate-950">
                    {{ item.reference }}
                  </span>
                  <span
                    v-if="item.dockId"
                    class="rounded bg-[#0B1528] px-2 py-0.5 font-mono-tabular text-xs font-bold text-white"
                  >
                    Tor {{ item.dockId }}
                  </span>
                </div>
                <div class="text-sm font-semibold text-slate-800">{{ item.carrier }}</div>
              </div>

              <span
                class="inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1"
                :class="statusPillClass(item.status)"
              >
                {{ store.t.statuses[item.status] }}
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-xs text-slate-600">
              <span>{{ item.licensePlate }}</span>
              <span>{{ item.origin }} → {{ item.destination }}</span>
              <span>ETA {{ item.etaTime }}</span>
              <span>{{ item.weightTons }}t / {{ item.pallets }} {{ store.t.table.palletsShort }}</span>
              <span v-if="item.delayMinutes > 0" class="font-bold text-[#DC2626]">
                +{{ item.delayMinutes }} {{ store.t.table.delayMin }}
              </span>
            </div>
          </div>

          <div class="mt-3 flex flex-wrap items-center gap-2 pt-2">
            <button
              v-if="canQuickAssign(item)"
              type="button"
              :data-testid="`card-auto-assign-${item.id}`"
              class="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-bold text-white transition-colors hover:bg-blue-700"
              @click="store.autoAssignDock(item)"
            >
              <Truck class="h-4 w-4" />
              <span>{{ store.t.table.autoAssign }}</span>
            </button>
            <button
              type="button"
              :data-testid="`card-inspect-${item.id}`"
              class="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100"
              @click="store.selectedShipmentId = item.id"
            >
              {{ store.t.table.inspect }}
            </button>
          </div>
        </article>
      </div>
    </template>
  </section>
</template>
