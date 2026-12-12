import { createRouter, createWebHistory } from "vue-router";
import LegalView from "../views/LegalView.vue";
import WorkbenchView from "../views/WorkbenchView.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "workbench",
      component: WorkbenchView,
    },
    {
      path: "/impressum",
      name: "impressum",
      component: LegalView,
      props: { mode: "impressum" },
    },
    {
      path: "/datenschutz",
      name: "datenschutz",
      component: LegalView,
      props: { mode: "datenschutz" },
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});
