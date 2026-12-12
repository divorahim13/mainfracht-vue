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
  if (state === "belegt") return "bg-blue-50 text-[#1D4ED8] ring-blue-200";
  return "bg-amber-50 text-[#D97706] ring-amber-200";
}
</script>

<template>
  <section
    class="rounded-2xl border bg-white p-4 shadow-xs sm:p-5"
    :class="store.ergonomyMode === 'terminal' ? 'border-2 border-slate-900' : 'border-slate-200'"
  >
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="font-display text-base font-bold text-slate-950 sm:text-lg">
          {{ store.t.dockBoard.title }}
        </h2>
        <p class="text-xs text-slate-600">
          {{ store.t.dockBoard.subtitle }}
        </p>
      </div>
      <span class="text-xs font-medium text-slate-500">
        {{ store.t.dockBoard.assignHint }}
      </span>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="dock in store.docks"
        :key="dock.id"
        :data-testid="`dock-card-${dock.id}`"
        class="flex flex-col justify-between rounded-xl border p-3.5 transition-all"
        :class="[
          dock.state === 'frei'
            ? 'border-emerald-200 bg-emerald-50/25'
            : dock.state === 'belegt'
              ? 'border-blue-200 bg-blue-50/30'
              : 'border-amber-200 bg-amber-50/40',
          store.ergonomyMode === 'terminal' ? 'min-h-40 border-2 p-4' : 'min-h-34',
        ]"
      >
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B192C] font-mono-tabular text-xs font-bold text-white">
                {{ dock.id }}
              </span>
              <div>
                <div class="text-sm font-bold text-slate-900">{{ dock.code }}</div>
                <div class="flex items-center gap-1 text-[11px] text-slate-500">
                  <Snowflake v-if="dock.zone === 'Kühl-Sektor'" class="h-3 w-3 text-sky-600" />
                  <Warehouse v-else class="h-3 w-3 text-slate-400" />
                  <span>{{ dock.zone }} • {{ store.t.dockBoard.maxTons }} {{ dock.maxTons }}t</span>
                </div>
              </div>
            </div>

            <span
              class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
              :class="stateBadgeClass(dock.state)"
            >
              {{ store.t.dockStates[dock.state] }}
            </span>
          </div>

          <div class="mt-3">
            <template v-if="assignedShipment(dock)">
              <button
                type="button"
                class="w-full rounded-lg border border-blue-200 bg-white p-2 text-left transition-colors hover:border-[#1D4ED8]"
                @click="store.selectedShipmentId = assignedShipment(dock)!.id"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-tabular text-xs font-bold text-[#1D4ED8]">
                    {{ assignedShipment(dock)!.reference }}
                  </span>
                  <span class="font-mono-tabular text-[11px] font-semibold text-slate-600">
                    {{ assignedShipment(dock)!.licensePlate }}
                  </span>
                </div>
                <div class="mt-0.5 truncate text-xs font-medium text-slate-800">
                  {{ assignedShipment(dock)!.carrier }}
                </div>
                <div class="mt-0.5 font-mono-tabular text-[11px] text-slate-500">
                  {{ assignedShipment(dock)!.weightTons }}t • {{ assignedShipment(dock)!.pallets }}
                  {{ store.t.table.palletsShort }}
                </div>
              </button>
            </template>

            <template v-else-if="dock.state === 'wartung'">
              <div class="flex items-center gap-2 rounded-lg border border-amber-200/80 bg-white/80 p-2.5 text-xs text-amber-800">
                <Wrench class="h-4 w-4 shrink-0" />
                <span>{{ store.t.dockStates.wartung }}</span>
              </div>
            </template>

            <template v-else>
              <div class="flex items-center gap-2 rounded-lg border border-dashed border-emerald-300 bg-white/70 p-2.5 text-xs text-emerald-800">
                <DoorOpen class="h-4 w-4 shrink-0" />
                <span>{{ store.t.dockBoard.emptySlot }}</span>
              </div>
            </template>
          </div>
        </div>

        <div v-if="assignedShipment(dock)" class="mt-2.5 flex justify-end">
          <button
            type="button"
            :data-testid="`release-dock-${dock.id}`"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
            :class="store.ergonomyMode === 'terminal' ? 'min-h-11 px-3.5 text-sm' : 'px-2.5 py-1 text-xs'"
            @click="store.releaseDock(dock)"
          >
            <LogOut class="h-3.5 w-3.5" />
            <span>{{ store.t.dockBoard.releaseBtn }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
