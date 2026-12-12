<script setup lang="ts">
import {
  Activity,
  ClipboardList,
  LayoutDashboard,
  PackageSearch,
  Settings,
  TabletSmartphone,
  X,
} from "lucide-vue-next";
import { onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import type { SidebarSection } from "../stores/logisticsStore";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();
const router = useRouter();
const clockText = ref(new Date().toLocaleTimeString("de-DE", { hour12: false }));

let timerId: number | undefined;
onMounted(() => {
  timerId = window.setInterval(() => {
    clockText.value = new Date().toLocaleTimeString("de-DE", { hour12: false });
  }, 1000);
});
onUnmounted(() => {
  if (timerId !== undefined) window.clearInterval(timerId);
});

interface NavEntry {
  id: SidebarSection;
  labelKey: keyof typeof store.t.sidebar;
  icon: typeof LayoutDashboard;
}

const navItems: NavEntry[] = [
  { id: "dashboard", labelKey: "dashboard", icon: LayoutDashboard },
  { id: "terminal", labelKey: "terminal", icon: TabletSmartphone },
  { id: "disposition", labelKey: "disposition", icon: ClipboardList },
  { id: "shipments", labelKey: "shipments", icon: PackageSearch },
  { id: "api", labelKey: "apiMonitor", icon: Activity },
  { id: "settings", labelKey: "settings", icon: Settings },
];

async function handleSelect(id: SidebarSection): Promise<void> {
  if (router.currentRoute.value.path !== "/" && id !== "api" && id !== "settings") {
    await router.push("/");
  }
  store.selectSidebarSection(id);
}
</script>

<template>
  <!-- Mobile Backdrop -->
  <div
    v-if="store.isMobileSidebarOpen"
    class="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
    @click="store.isMobileSidebarOpen = false"
  />

  <aside
    data-testid="sidebar-nav"
    class="fixed inset-y-0 left-0 z-50 flex w-60 shrink-0 flex-col justify-between border-r border-slate-800/80 bg-[#0B1528] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-56 lg:translate-x-0"
    :class="store.isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
  >
    <div>
      <!-- Brand Header -->
      <div class="flex items-center justify-between border-b border-slate-800/80 px-4 py-3.5">
        <RouterLink
          to="/"
          class="flex items-center gap-2.5 focus:outline-none"
          @click="store.isMobileSidebarOpen = false"
        >
          <img
            src="/images/brand-mainfracht.jpg"
            alt="MainFracht Vue Emblem"
            class="h-9 w-9 shrink-0 rounded-lg border border-slate-700/80 object-cover shadow-xs"
          />
          <div class="min-w-0">
            <div class="font-display text-base font-bold tracking-tight text-white">
              MainFracht<span class="text-sky-400">.Vue</span>
            </div>
            <p class="truncate text-[11px] text-slate-400">
              {{ store.t.brandTagline }}
            </p>
          </div>
        </RouterLink>

        <button
          type="button"
          class="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          @click="store.isMobileSidebarOpen = false"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Navigation Links -->
      <nav aria-label="Primary Workbench Navigation" class="space-y-1 px-3 py-4">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :data-testid="`sidebar-${item.id}`"
          class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all"
          :class="
            store.activeSection === item.id
              ? 'bg-gradient-to-r from-[#1D4ED8]/90 to-[#1E3A8A]/70 text-white shadow-xs ring-1 ring-sky-400/30'
              : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
          "
          @click="handleSelect(item.id)"
        >
          <component
            :is="item.icon"
            class="h-4 w-4 shrink-0"
            :class="store.activeSection === item.id ? 'text-sky-300' : 'text-slate-400'"
          />
          <span class="truncate">{{ store.t.sidebar[item.labelKey] }}</span>
        </button>
      </nav>
    </div>

    <!-- Bottom Status + Frankfurt Rhein-Main Skyline Silhouette -->
    <div class="space-y-3 px-3 pb-4">
      <div class="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span class="text-xs font-semibold text-slate-200">
            {{ store.t.sidebar.systemOnline }}
          </span>
        </div>
        <div class="mt-1 font-mono-tabular text-[11px] text-slate-400">
          FRA-01 · {{ clockText }}
        </div>
      </div>

      <!-- Clean Minimalist Frankfurt Skyline Vector Silhouette -->
      <div class="overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/40 px-3 pt-3 pb-2.5">
        <svg
          viewBox="0 0 200 54"
          class="h-12 w-full text-slate-700/70"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="6" y="34" width="12" height="20" rx="1" />
          <rect x="22" y="24" width="10" height="30" rx="1" />
          <polygon points="44,12 52,12 54,54 42,54" />
          <rect x="60" y="28" width="14" height="26" rx="1" />
          <path d="M84 54 L84 10 L90 4 L96 10 L96 54 Z" />
          <rect x="102" y="18" width="12" height="36" rx="1" />
          <rect x="118" y="30" width="11" height="24" rx="1" />
          <path d="M136 54 L139 20 L141 6 L143 20 L146 54 Z" />
          <rect x="152" y="26" width="14" height="28" rx="1" />
          <rect x="170" y="36" width="12" height="18" rx="1" />
          <rect x="185" y="40" width="10" height="14" rx="1" />
        </svg>
        <p class="mt-1 text-[11px] font-medium text-slate-400">
          {{ store.t.sidebar.regionLabel }}
        </p>
      </div>
    </div>
  </aside>
</template>
