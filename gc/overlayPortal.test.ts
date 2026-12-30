// @vitest-environment happy-dom
// A full-screen overlay is lifted INTO the phone frame when one exists, else
// into the app's root, keeping whatever focus it held.
import { beforeEach, describe, expect, it } from "vitest";
import { overlayPortal } from "./overlayPortal";

beforeEach(() => (document.body.innerHTML = ""));

describe("overlayPortal", () => {
	it("moves the node into the phone frame and restores its focused child", () => {
		const frame = document.createElement("div");
		frame.className = "mobile-preview-frame";
		const clipped = document.createElement("div");
		const node = document.createElement("div");
		const input = document.createElement("input");
		node.appendChild(input);
		clipped.appendChild(node);
		document.body.append(frame, clipped);
		input.focus();
		const action = overlayPortal(node);
		expect(node.parentElement).toBe(frame);
		expect(document.activeElement).toBe(input);
		action.destroy();
		expect(node.isConnected).toBe(false);
	});

	it("stays inside the app's root on a real phone, where Svelte hears its clicks", () => {
		const root = document.createElement("div");
		root.dataset.appRoot = "";
		const node = document.createElement("div");
		document.body.append(root, node);
		overlayPortal(node);
		expect(node.parentElement).toBe(root);
	});

	it("falls back to the body in a page with no app root", () => {
		const node = document.createElement("div");
		document.body.appendChild(document.createElement("div")).appendChild(node);
		overlayPortal(node);
		expect(node.parentElement).toBe(document.body);
	});
});
