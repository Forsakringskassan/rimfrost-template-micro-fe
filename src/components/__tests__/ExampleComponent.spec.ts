import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import ExampleComponent from "../ExampleComponent.vue";

describe("ExampleComponent", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("shows the handläggning-ID passed by the portal", () => {
    const wrapper = mount(ExampleComponent, {
      props: { handlaggningId: "abc-123" },
    });

    expect(wrapper.find("h2").text()).toBe("Handläggnings-ID: abc-123");
  });

  it("renders the button as a medium primary FKUI button", () => {
    const wrapper = mount(ExampleComponent, {
      props: { handlaggningId: "abc-123" },
    });

    const button = wrapper.find("button");
    expect(button.classes()).toEqual(
      expect.arrayContaining(["button", "button--primary", "button--medium"]),
    );
  });

  it("increases the counter when the button is clicked", async () => {
    const wrapper = mount(ExampleComponent, {
      props: { handlaggningId: "abc-123" },
    });

    await wrapper.find("button").trigger("click");

    expect(wrapper.text()).toContain("Räknare: 1");
  });
});
