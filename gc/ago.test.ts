import { afterEach, expect, test, vi } from "vitest";
import { ago } from "./ago";

afterEach(() => vi.useRealTimers());

test("under a minute is now; then whole minutes, hours, days, weeks and years; a time ahead of the clock is now", () => {
	vi.useFakeTimers({ now: Date.parse("2026-11-09T12:00:00Z") });
	const before = (min: number) => new Date(Date.now() - min * 60_000).toISOString();
	expect([0, 59, 60, 90, 1439, 1440, 10079, 10080, 30240, 525600].map((m) => ago(before(m)))).toEqual(["now", "59m", "1h", "1h", "23h", "1d", "6d", "1w", "3w", "1y"]);
	expect(ago("2026-11-09T13:00:00Z")).toBe("now");
});
