<script setup lang="ts">
import AppFooter from "./components/AppFooter.vue";
import SettingsDrawer from "./components/SettingsDrawer.vue";
import SidebarNav from "./components/SidebarNav.vue";
import TopNav from "./components/TopNav.vue";
</script>

<template>
  <div class="flex min-h-screen bg-[#EEF2F7] text-slate-900">
    <SidebarNav />
    <div class="flex min-w-0 flex-1 flex-col">
      <TopNav />
      <div class="flex-1">
        <RouterView />
      </div>
      <AppFooter />
    </div>
    <SettingsDrawer />
  </div>
</template>
