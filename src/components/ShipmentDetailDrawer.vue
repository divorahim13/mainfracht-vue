<script setup lang="ts">
import { CheckCircle2, Trash2, X } from "lucide-vue-next";
import { ref, watch } from "vue";
import type { ShipmentStatus } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

const draftDockId = ref<string | null>(null);
const draftStatus = ref<ShipmentStatus>("im_hof");
const draftDelay = ref<number>(0);
const draftNotes = ref<string>("");

watch(
  () => store.selectedShipment,
  (item) => {
    if (!item) return;
    draftDockId.value = item.dockId;
    draftStatus.value = item.status;
    draftDelay.value = item.delayMinutes;
    draftNotes.value = item.notes;
    store.apiError = null;
  },
  { immediate: true },
);

const statuses: ShipmentStatus[] = ["geplant", "im_hof", "an_rampe", "verspaetet", "abgefertigt"];

async function saveChanges(): Promise<void> {
  const current = store.selectedShipment;
  if (!current) return;
  const ok = await store.updateShipment(current.id, {
    dockId: draftDockId.value,
    status: draftDockId.value && draftStatus.value !== "abgefertigt" ? "an_rampe" : draftStatus.value,
    delayMinutes: Number(draftDelay.value) || 0,
    notes: draftNotes.value,
  });
  if (ok) {
    store.selectedShipmentId = null;
  }
}

async function markCompleted(): Promise<void> {
  const current = store.selectedShipment;
  if (!current) return;
  const ok = await store.updateShipment(current.id, {
    dockId: null,
    status: "abgefertigt",
  });
  if (ok) {
    store.selectedShipmentId = null;
  }
}

async function removeShipment(): Promise<void> {
  const current = store.selectedShipment;
  if (!current) return;
  await store.deleteShipment(current.id);
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.selectedShipment"
      class="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
      @click.self="store.selectedShipmentId = null"
    >
      <aside
        role="dialog"
        aria-modal="true"
        :aria-label="store.t.drawer.title"
        data-testid="shipment-detail-drawer"
        class="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
      >
        <div>
          <div class="flex items-center justify-between border-b border-slate-200 bg-[#0B192C] px-5 py-4 text-white">
            <div>
              <p class="font-mono-tabular text-xs font-semibold text-sky-300">
                {{ store.selectedShipment.reference }}
              </p>
              <h2 class="font-display text-base font-bold">
                {{ store.t.drawer.title }}
              </h2>
            </div>
            <button
              type="button"
              data-testid="close-detail-drawer"
              class="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              @click="store.selectedShipmentId = null"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <div class="space-y-5 p-5">
            <div
              v-if="store.apiError"
              role="alert"
              class="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-[#DC2626]"
            >
              {{ store.apiError }}
            </div>

            <!-- Metadata cards -->
            <div class="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <div>
                <div class="font-semibold text-slate-500">{{ store.t.drawer.carrierDetails }}</div>
                <div class="mt-1 font-bold text-slate-900">{{ store.selectedShipment.carrier }}</div>
                <div class="font-mono-tabular text-slate-600">{{ store.selectedShipment.licensePlate }}</div>
              </div>
              <div>
                <div class="font-semibold text-slate-500">{{ store.t.drawer.routeTiming }}</div>
                <div class="mt-1 font-bold text-slate-900">
                  {{ store.selectedShipment.origin }} → {{ store.selectedShipment.destination }}
                </div>
                <div class="font-mono-tabular text-slate-600">
                  ETA {{ store.selectedShipment.etaTime }} • {{ store.selectedShipment.weightTons }}t
                </div>
              </div>
            </div>

            <!-- Form fields -->
            <div class="space-y-4">
              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-700">
                  {{ store.t.drawer.dockAllocation }}
                </label>
                <select
                  v-model="draftDockId"
                  data-testid="drawer-dock-select"
                  class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option :value="null">{{ store.t.drawer.unassigned }}</option>
                  <option
                    v-for="dock in store.docks"
                    :key="dock.id"
                    :value="dock.id"
                    :disabled="
                      dock.state === 'wartung' ||
                        (dock.state === 'belegt' && dock.currentShipmentId !== store.selectedShipment.id)
                    "
                  >
                    {{ dock.code }} ({{ dock.zone }}, {{ store.t.dockBoard.maxTons }} {{ dock.maxTons }}t) —
                    {{ store.t.dockStates[dock.state] }}
                  </option>
                </select>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="mb-1.5 block text-xs font-semibold text-slate-700">
                    {{ store.t.drawer.statusLabel }}
                  </label>
                  <select
                    v-model="draftStatus"
                    class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  >
                    <option v-for="st in statuses" :key="st" :value="st">
                      {{ store.t.statuses[st] }}
                    </option>
                  </select>
                </div>

                <div>
                  <label class="mb-1.5 block text-xs font-semibold text-slate-700">
                    {{ store.t.drawer.delayLabel }}
                  </label>
                  <input
                    v-model.number="draftDelay"
                    type="number"
                    min="0"
                    max="1440"
                    class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono-tabular text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-700">
                  {{ store.t.drawer.notesLabel }}
                </label>
                <textarea
                  v-model="draftNotes"
                  rows="3"
                  class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-2.5 border-t border-slate-200 bg-slate-50 p-5">
          <button
            type="button"
            data-testid="drawer-save-btn"
            class="w-full rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            @click="saveChanges"
          >
            {{ store.t.drawer.applyChanges }}
          </button>

          <div class="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-testid="drawer-complete-btn"
              class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#059669] transition-colors hover:bg-emerald-100"
              @click="markCompleted"
            >
              <CheckCircle2 class="h-4 w-4" />
              <span>{{ store.t.drawer.markCompleted }}</span>
            </button>

            <button
              type="button"
              data-testid="drawer-delete-btn"
              class="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-red-100"
              @click="removeShipment"
            >
              <Trash2 class="h-4 w-4" />
              <span>{{ store.t.drawer.deleteRecord }}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
