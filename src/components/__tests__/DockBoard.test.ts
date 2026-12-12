import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { describe, expect, it, vi } from "vitest";
import { INITIAL_DOCKS, INITIAL_SHIPMENTS, reconcileDocks } from "../../domain/yardLogic";
import { useLogisticsStore } from "../../stores/logisticsStore";
import DockBoard from "../DockBoard.vue";

describe("DockBoard.vue", () => {
  it("renders all 8 docks and calls releaseDock when Räumen button is clicked", async () => {
    const pinia = createPinia();
    setActivePinia(pinia);
    const store = useLogisticsStore();
    store.shipments = INITIAL_SHIPMENTS.map((s) => ({ ...s }));
    store.docks = reconcileDocks(INITIAL_DOCKS, store.shipments);
    const releaseSpy = vi.spyOn(store, "releaseDock").mockResolvedValue(true);

    const wrapper = mount(DockBoard, {
      global: {
        plugins: [pinia],
      },
    });

    expect(wrapper.find('[data-testid="dock-card-R1"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="dock-card-R8"]').exists()).toBe(true);
    expect(wrapper.text()).toContain("Tor R1");
    expect(wrapper.text()).toContain("MF-2027-8841");

    const releaseBtn = wrapper.get('[data-testid="release-dock-R1"]');
    await releaseBtn.trigger("click");
    expect(releaseSpy).toHaveBeenCalledOnce();
  });
});
