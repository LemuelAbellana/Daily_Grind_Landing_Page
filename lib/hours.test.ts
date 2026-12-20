import { describe, expect, it } from "vitest";
import { shop } from "@/config/shop";
import { formatTime, todayHours } from "./hours";

describe("todayHours (Asia/Manila, UTC+8)", () => {
  it("uses Manila time, not UTC", () => {
    // Sun 2026-12-20 23:30 UTC is already Mon 07:30 in Manila: weekday hours
    expect(todayHours(shop.hours, new Date("2026-12-20T23:30:00Z"))?.open).toBe(
      "09:00",
    );
    // Sun 2026-12-20 09:30 UTC = Sun 17:30 Manila: Sunday hours
    expect(todayHours(shop.hours, new Date("2026-12-20T09:30:00Z"))?.open).toBe(
      "10:00",
    );
  });

  it("formats times", () => {
    expect(formatTime("09:00")).toBe("9 AM");
    expect(formatTime("20:30")).toBe("8:30 PM");
  });
});
