// @vitest-environment happy-dom
import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { afterEach, expect, it, vi } from "vitest";
import PinRow from "./PinRow.svelte";

afterEach(cleanup);

const items = [{ src: "/a.webp", name: "a" }, { src: "/b.webp", name: "b" }, { src: "/c.webp", label: "c3", name: "c" }];

it("puts the current pin on the placard, and each pin picks itself", async () => {
	const onpick = vi.fn();
	const { container } = render(PinRow, { items, current: 1, onpick });
	const pins = [...container.querySelectorAll<HTMLButtonElement>("button.pc")];
	expect(pins.map((p) => p.getAttribute("aria-pressed"))).toEqual(["false", "true", "false"]);
	await fireEvent.click(pins[2]!);
	expect(onpick).toHaveBeenCalledWith(2);
});

it("more is a button only when it has something to do", async () => {
	const onmore = vi.fn();
	const { container } = render(PinRow, { items, current: 0, onpick: vi.fn(), more: "more", onmore, moreLabel: "library" });
	await fireEvent.click(container.querySelector<HTMLButtonElement>("button.pm")!);
	expect(onmore).toHaveBeenCalledTimes(1);
	cleanup();
	const bare = render(PinRow, { items, current: 0, onpick: vi.fn(), more: "more" });
	expect(bare.container.querySelector(".pm")).toBeNull();
});
