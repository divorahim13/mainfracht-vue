<script setup lang="ts">
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
</script>

<template>
  <footer class="mt-8 border-t border-slate-200 bg-white">
    <div class="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span class="font-semibold text-slate-900">{{ store.t.footer.rights }}</span>
        <a href="mailto:divo732@gmail.com" class="font-medium text-[#1D4ED8] hover:underline">
          {{ store.t.footer.support }}
        </a>
        <span class="text-slate-400">•</span>
        <span>{{ store.t.footer.builtFor }}</span>
      </div>

      <div class="flex items-center gap-4 font-medium">
        <RouterLink to="/impressum" class="hover:text-slate-950 hover:underline">
          {{ store.t.nav.impressum }}
        </RouterLink>
        <RouterLink to="/datenschutz" class="hover:text-slate-950 hover:underline">
          {{ store.t.nav.datenschutz }}
        </RouterLink>
      </div>
    </div>
  </footer>
</template>
