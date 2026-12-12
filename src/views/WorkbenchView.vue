<script setup lang="ts">
import { onMounted } from "vue";
import ApiQaDrawer from "../components/ApiQaDrawer.vue";
import DockBayModal from "../components/DockBayModal.vue";
import DockBoard from "../components/DockBoard.vue";
import NewShipmentModal from "../components/NewShipmentModal.vue";
import ShipmentDetailDrawer from "../components/ShipmentDetailDrawer.vue";
import ShipmentTable from "../components/ShipmentTable.vue";
import YardHeroStrip from "../components/YardHeroStrip.vue";
import { useLogisticsStore } from "../stores/logisticsStore";

const store = useLogisticsStore();

onMounted(() => {
  void store.loadYardData();
});
</script>

<template>
  <main class="w-full space-y-3 px-4 py-3 sm:px-5">
    <YardHeroStrip />
    <DockBoard />
    <ShipmentTable />

    <DockBayModal />
    <ShipmentDetailDrawer />
    <NewShipmentModal />
    <ApiQaDrawer />
  </main>
</template>
