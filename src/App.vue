<script setup lang="ts">
import AppFooter from "./components/AppFooter.vue";
import TopNav from "./components/TopNav.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#F4F6F9] text-slate-900">
    <TopNav />
    <div class="flex-1">
      <RouterView />
    </div>
    <AppFooter />
  </div>
</template>
