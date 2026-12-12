<script setup lang="ts">
import { AlertTriangle, CheckCircle2, Snowflake, Truck, Wrench, X } from "lucide-vue-next";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.selectedDock"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      @click.self="store.selectedDockId = null"
    >
      <div
        role="dialog"
        aria-modal="true"
        data-testid="dock-bay-modal"
        class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div class="flex items-center justify-between border-b border-slate-200 bg-[#0B1528] px-5 py-4 text-white">
          <div class="flex items-center gap-3">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] font-mono-tabular text-xs font-bold">
              {{ store.selectedDock.id }}
            </span>
            <div>
              <h2 class="font-display text-base font-bold">
                {{ store.selectedDock.code }} · {{ store.selectedDock.zone }}
              </h2>
              <p class="font-mono-tabular text-xs text-slate-300">
                {{ store.t.dockBoard.maxTons }} {{ store.selectedDock.maxTons }}t ·
                {{ store.t.dockStates[store.selectedDock.state] }}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="close-dock-modal"
            class="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
            @click="store.selectedDockId = null"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <div class="space-y-4 p-5">
          <!-- Maintenance State Notice -->
          <template v-if="store.selectedDock.state === 'wartung'">
            <div class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <div class="flex items-center gap-2 font-bold">
                <Wrench class="h-4 w-4 shrink-0" />
                <span>{{ store.t.dockBoard.modalMaintTitle }}</span>
              </div>
              <p class="mt-1 text-xs leading-relaxed text-amber-800">
                {{ store.t.reasons.dock_maintenance }}
              </p>
            </div>

            <button
              type="button"
              data-testid="toggle-maint-btn"
              class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              @click="store.toggleDockMaintenance(store.selectedDock.id, false)"
            >
              <CheckCircle2 class="h-4 w-4" />
              <span>{{ store.t.dockBoard.disableMaintBtn }}</span>
            </button>
          </template>

          <!-- Free Dock Bay: 1-Click Assign Waiting Trucks -->
          <template v-else>
            <div>
              <h3 class="mb-2.5 text-xs font-bold tracking-wider text-slate-600 uppercase">
                {{ store.t.dockBoard.modalAssignTitle }}
              </h3>

              <div
                v-if="store.waitingShipments.length === 0"
                class="rounded-xl border border-dashed border-slate-300 p-5 text-center text-xs text-slate-500"
              >
                {{ store.t.dockBoard.noWaitingTrucks }}
              </div>

              <div v-else class="space-y-2">
                <button
                  v-for="truck in store.waitingShipments"
                  :key="truck.id"
                  type="button"
                  :data-testid="`modal-assign-${truck.id}`"
                  :disabled="truck.weightTons > store.selectedDock.maxTons"
                  class="flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all"
                  :class="
                    truck.weightTons > store.selectedDock.maxTons
                      ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
                      : 'cursor-pointer border-slate-200 bg-white hover:border-[#2563EB] hover:bg-blue-50/40'
                  "
                  @click="store.assignShipmentToDock(truck.id, store.selectedDock!.id)"
                >
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="font-mono-tabular text-xs font-bold text-slate-950">
                        {{ truck.reference }}
                      </span>
                      <Snowflake
                        v-if="truck.priority === 'kuehlkette'"
                        class="h-3.5 w-3.5 text-sky-600"
                      />
                      <span
                        v-if="truck.status === 'verspaetet'"
                        class="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-[#DC2626] ring-1 ring-red-200"
                      >
                        +{{ truck.delayMinutes }} {{ store.t.table.delayMin }}
                      </span>
                    </div>
                    <div class="mt-0.5 truncate text-xs font-semibold text-slate-800">
                      {{ truck.carrier }} · {{ truck.licensePlate }}
                    </div>
                    <div class="font-mono-tabular text-[11px] text-slate-500">
                      {{ truck.weightTons }}t · ETA {{ truck.etaTime }}
                    </div>
                  </div>

                  <span
                    v-if="truck.weightTons > store.selectedDock.maxTons"
                    class="inline-flex shrink-0 items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-[#DC2626]"
                  >
                    <AlertTriangle class="h-3.5 w-3.5" />
                    {{ store.t.dockBoard.overweight }}
                  </span>
                  <span
                    v-else
                    class="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Truck class="h-3.5 w-3.5" />
                    {{ store.selectedDock.id }}
                  </span>
                </button>
              </div>
            </div>

            <div class="border-t border-slate-200 pt-3">
              <button
                type="button"
                data-testid="toggle-maint-btn"
                class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100"
                @click="store.toggleDockMaintenance(store.selectedDock.id, true)"
              >
                <Wrench class="h-3.5 w-3.5" />
                <span>{{ store.t.dockBoard.enableMaintBtn }}</span>
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>
