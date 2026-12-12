<script setup lang="ts">
import { DoorOpen, LogOut, Snowflake, Warehouse, Wrench } from "lucide-vue-next";
import { computed } from "vue";
import type { DockBay, Shipment } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

const shipmentById = computed(() => {
  const map = new Map<string, Shipment>();
  for (const s of store.shipments) {
    map.set(s.id, s);
  }
  return map;
});

function assignedShipment(dock: DockBay): Shipment | null {
  return dock.currentShipmentId ? (shipmentById.value.get(dock.currentShipmentId) ?? null) : null;
}

function stateBadgeClass(state: DockBay["state"]): string {
  if (state === "frei") return "bg-emerald-50 text-[#059669] ring-emerald-200";
  if (state === "belegt") return "bg-blue-50 text-[#2563EB] ring-blue-200";
  return "bg-amber-50 text-[#D97706] ring-amber-200";
}
</script>

<template>
  <section
    id="dock-board-section"
    class="rounded-2xl border bg-white p-4 shadow-xs sm:p-5"
    :class="store.ergonomyMode === 'terminal' ? 'border-2 border-slate-900' : 'border-slate-200/90'"
  >
    <div class="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex items-center gap-2">
        <Warehouse class="h-4 w-4 text-slate-600" />
        <h2 class="font-display text-sm font-bold text-slate-950 sm:text-base">
          {{ store.t.dockBoard.title }}
        </h2>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <span class="h-2 w-2 rounded-full bg-emerald-500" />
          {{ store.t.dockBoard.liveStatusPill }}
        </span>

        <select
          v-model="store.zoneFilter"
          data-testid="dock-zone-filter"
          aria-label="Filter docks by zone"
          class="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-[#2563EB] focus:bg-white focus:outline-none"
        >
          <option value="alle">{{ store.t.dockBoard.allZones }}</option>
          <option value="Nord">Nord</option>
          <option value="Süd">Süd</option>
          <option value="Kühl-Sektor">Kühl-Sektor</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="dock in store.filteredDocks"
        :key="dock.id"
        :data-testid="`dock-card-${dock.id}`"
        class="flex flex-col justify-between rounded-xl border p-3 transition-all"
        :class="[
          dock.state === 'frei'
            ? 'border-emerald-200/90 bg-emerald-50/20'
            : dock.state === 'belegt'
              ? 'border-blue-200/90 bg-slate-50/70'
              : 'border-amber-200 bg-amber-50/35',
          store.ergonomyMode === 'terminal' ? 'min-h-38 border-2 p-3.5' : 'min-h-30',
        ]"
      >
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B1528] font-mono-tabular text-[11px] font-bold text-white">
                {{ dock.id }}
              </span>
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-900 sm:text-sm">{{ dock.code }}</div>
                <div class="flex items-center gap-1 text-[11px] text-slate-500">
                  <Snowflake v-if="dock.zone === 'Kühl-Sektor'" class="h-3 w-3 text-sky-600" />
                  <span>{{ dock.zone }} • {{ store.t.dockBoard.maxTons }} {{ dock.maxTons }}t</span>
                </div>
              </div>
            </div>

            <span
              class="inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1"
              :class="stateBadgeClass(dock.state)"
            >
              {{ store.t.dockStates[dock.state] }}
            </span>
          </div>

          <div class="mt-2.5">
            <template v-if="assignedShipment(dock)">
              <div class="rounded-lg border border-slate-200 bg-white p-2 shadow-2xs">
                <button
                  type="button"
                  class="w-full text-left focus:outline-none"
                  @click="store.selectedShipmentId = assignedShipment(dock)!.id"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono-tabular text-xs font-bold text-[#2563EB] hover:underline">
                      {{ assignedShipment(dock)!.reference }}
                    </span>
                    <span class="font-mono-tabular text-[10px] font-semibold text-slate-500">
                      {{ assignedShipment(dock)!.licensePlate }}
                    </span>
                  </div>
                  <div class="mt-0.5 truncate text-xs font-medium text-slate-800">
                    {{ assignedShipment(dock)!.carrier }}
                  </div>
                </button>
                <div class="mt-1.5 flex items-center justify-between gap-1.5 border-t border-slate-100 pt-1.5">
                  <span class="truncate font-mono-tabular text-[11px] whitespace-nowrap text-slate-500">
                    {{ assignedShipment(dock)!.weightTons }}t • {{ assignedShipment(dock)!.pallets }}
                    {{ store.t.table.palletsShort }}
                  </span>
                  <button
                    type="button"
                    :data-testid="`release-dock-${dock.id}`"
                    :class="
                      store.ergonomyMode === 'terminal'
                        ? 'min-h-9 px-2.5 text-xs'
                        : 'px-2 py-0.5 text-[11px]'
                    "
                    class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-slate-50 font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
                    @click="store.releaseDock(dock)"
                  >
                    <LogOut class="h-3 w-3 shrink-0" />
                    <span>{{ store.t.dockBoard.releaseBtn }}</span>
                  </button>
                </div>
              </div>
            </template>

            <template v-else-if="dock.state === 'wartung'">
              <div class="flex items-center gap-2 rounded-lg border border-amber-200/80 bg-white/80 p-2.5 text-xs text-amber-800">
                <Wrench class="h-3.5 w-3.5 shrink-0" />
                <span>{{ store.t.dockStates.wartung }}</span>
              </div>
            </template>

            <template v-else>
              <div class="flex items-center gap-2 rounded-lg border border-dashed border-emerald-300 bg-white/85 p-2.5 text-xs text-emerald-800">
                <DoorOpen class="h-3.5 w-3.5 shrink-0" />
                <span>{{ store.t.dockBoard.emptySlot }}</span>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
