<script setup lang="ts">
import { X } from "lucide-vue-next";
import { reactive, ref } from "vue";
import { createShipmentSchema } from "../domain/schemas";
import type { CargoPriority } from "../domain/types";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
const formError = ref<string | null>(null);

const form = reactive({
  reference: "MF-2027-990",
  carrier: "RheinCargo Express GmbH",
  licensePlate: "F-RC 4082",
  origin: "Stuttgart",
  destination: "Frankfurt-Süd",
  etaTime: "15:10",
  slotWindow: "15:00-15:45",
  weightTons: 18.4,
  pallets: 26,
  priority: "express" as CargoPriority,
  notes: "Prioritätstor über Ostzufahrt",
});

async function submitForm(): Promise<void> {
  formError.value = null;
  const payload = {
    ...form,
    weightTons: Number(form.weightTons),
    pallets: Number(form.pallets),
    delayMinutes: 0,
    status: "im_hof" as const,
    dockId: null,
  };

  const parsed = createShipmentSchema.safeParse(payload);
  if (!parsed.success) {
    formError.value = parsed.error.issues[0]?.message ?? "Validation failed";
    return;
  }

  const ok = await store.createShipment(parsed.data);
  if (!ok) {
    formError.value = store.apiError;
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.isCreateModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      @click.self="store.isCreateModalOpen = false"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="store.t.createModal.title"
        data-testid="create-shipment-modal"
        class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div class="flex items-center justify-between border-b border-slate-200 bg-[#0B192C] px-5 py-4 text-white">
          <div>
            <h2 class="font-display text-base font-bold">{{ store.t.createModal.title }}</h2>
            <p class="text-xs text-slate-300">{{ store.t.createModal.subtitle }}</p>
          </div>
          <button
            type="button"
            class="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
            @click="store.isCreateModalOpen = false"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <form class="space-y-4 p-5" @submit.prevent="submitForm">
          <div
            v-if="formError"
            role="alert"
            class="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-[#DC2626]"
          >
            {{ formError }}
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.reference }}
              </label>
              <input
                v-model="form.reference"
                data-testid="input-reference"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono-tabular text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.licensePlate }}
              </label>
              <input
                v-model="form.licensePlate"
                data-testid="input-plate"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono-tabular text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div class="sm:col-span-2">
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.carrier }}
              </label>
              <input
                v-model="form.carrier"
                data-testid="input-carrier"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.origin }}
              </label>
              <input
                v-model="form.origin"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.destination }}
              </label>
              <input
                v-model="form.destination"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.etaTime }}
              </label>
              <input
                v-model="form.etaTime"
                pattern="\d{2}:\d{2}"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono-tabular text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.priority }}
              </label>
              <select
                v-model="form.priority"
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="normal">{{ store.t.priorities.normal }}</option>
                <option value="express">{{ store.t.priorities.express }}</option>
                <option value="kuehlkette">{{ store.t.priorities.kuehlkette }}</option>
              </select>
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.weightTons }}
              </label>
              <input
                v-model.number="form.weightTons"
                type="number"
                step="0.1"
                min="0.1"
                max="44"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono-tabular text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.pallets }}
              </label>
              <input
                v-model.number="form.pallets"
                type="number"
                min="1"
                max="66"
                required
                class="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono-tabular text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div class="sm:col-span-2">
              <label class="mb-1 block text-xs font-semibold text-slate-700">
                {{ store.t.createModal.notes }}
              </label>
              <input
                v-model="form.notes"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div class="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              class="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              @click="store.isCreateModalOpen = false"
            >
              {{ store.t.createModal.cancel }}
            </button>
            <button
              type="submit"
              data-testid="submit-create-shipment"
              class="rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              {{ store.t.createModal.submit }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
