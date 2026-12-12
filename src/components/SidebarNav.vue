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
    class="fixed inset-y-0 left-0 z-50 flex w-56 shrink-0 flex-col justify-between border-r border-slate-800/80 bg-gradient-to-b from-[#0B172B] via-[#0B1628] to-[#08101E] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-52 lg:translate-x-0"
    :class="store.isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
  >
    <div>
      <!-- Brand Header -->
      <div class="flex items-center justify-between px-4 py-3.5">
        <RouterLink
          to="/"
          class="flex items-center gap-2.5 focus:outline-none"
          @click="store.isMobileSidebarOpen = false"
        >
          <img
            src="/images/brand-mainfracht.jpg"
            alt="MainFracht Vue Emblem"
            class="h-8 w-8 shrink-0 rounded-lg border border-sky-500/30 object-cover shadow-xs"
          />
          <div class="min-w-0">
            <div class="font-display text-sm font-bold tracking-tight text-white">
              MainFracht<span class="text-sky-400">.Vue</span>
            </div>
            <p class="truncate text-[10px] text-slate-400">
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
      <nav aria-label="Primary Workbench Navigation" class="space-y-1 px-2.5 py-2">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :data-testid="`sidebar-${item.id}`"
          class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all"
          :class="
            store.activeSection === item.id
              ? 'bg-gradient-to-r from-[#2563EB]/90 via-[#1D4ED8]/75 to-[#1E3A8A]/45 text-white shadow-xs ring-1 ring-sky-400/35'
              : 'text-slate-300/90 hover:bg-slate-800/60 hover:text-white'
          "
          @click="handleSelect(item.id)"
        >
          <component
            :is="item.icon"
            class="h-4 w-4 shrink-0"
            :class="store.activeSection === item.id ? 'text-white' : 'text-slate-400'"
          />
          <span class="truncate">{{ store.t.sidebar[item.labelKey] }}</span>
        </button>
      </nav>
    </div>

    <!-- Bottom System Online Pill + Open Frankfurt Skyline Silhouette -->
    <div class="space-y-3 pt-4">
      <div class="mx-3 rounded-xl border border-slate-700/60 bg-slate-800/45 px-3 py-2.5 backdrop-blur-xs">
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span class="text-xs font-semibold text-slate-100">
            {{ store.t.sidebar.systemOnline }}
          </span>
        </div>
        <div class="mt-0.5 pl-4 font-mono-tabular text-[10px] text-slate-400">
          FRA-01 · {{ clockText }}
        </div>
      </div>

      <!-- Open Minimalist Frankfurt Rhein-Main Skyline (Commerzbank, Messeturm, Europaturm) -->
      <div class="relative px-3 pb-3">
        <svg
          viewBox="0 0 210 78"
          class="w-full text-slate-600/55"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="4" y="54" width="14" height="24" rx="1" />
          <rect x="20" y="42" width="12" height="36" rx="1" />
          <path d="M35 78 L39 22 L43 10 L47 22 L51 78 Z" />
          <rect x="55" y="46" width="15" height="32" rx="1" />
          <path d="M74 78 L74 16 L80 6 L82 0 L84 6 L90 16 L90 78 Z" />
          <rect x="94" y="34" width="13" height="44" rx="1" />
          <rect x="110" y="44" width="11" height="34" rx="1" />
          <!-- Europaturm Fernsehturm -->
          <rect x="129" y="10" width="2" height="68" />
          <ellipse cx="130" cy="24" rx="7" ry="2.8" />
          <rect x="142" y="38" width="14" height="40" rx="1" />
          <rect x="159" y="48" width="12" height="30" rx="1" />
          <rect x="174" y="56" width="13" height="22" rx="1" />
          <rect x="190" y="62" width="14" height="16" rx="1" />
        </svg>
        <p class="mt-1 text-[11px] leading-tight font-medium text-slate-400">
          {{ store.t.sidebar.regionLabel }}
        </p>
      </div>
    </div>
  </aside>
</template>
