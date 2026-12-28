import { describe, expect, it } from "vitest";
import { shop } from "@/config/shop";
import { formatTime, openStatus, todayHours } from "./hours";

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

  it("says whether the shop is open, and when that changes", () => {
    const at = (
      iso: string,
      hours: Parameters<typeof openStatus>[0] = shop.hours,
    ) => openStatus(hours, new Date(`${iso}+08:00`));
    // 2026-12-19 is a Saturday (9 to 8), 2026-12-20 a Sunday (10 to 6)
    expect(at("2026-12-19T08:59")).toEqual({
      open: false,
      text: "Opens 9 AM today",
    });
    expect(at("2026-12-19T09:00")).toEqual({
      open: true,
      text: "Open now, until 8 PM",
    });
    expect(at("2026-12-19T20:00")).toEqual({
      open: false,
      text: "Closed, opens 10 AM tomorrow",
    });
    expect(at("2026-12-20T18:30").text).toBe("Closed, opens 9 AM tomorrow");
    // Closed on Sundays: Saturday night skips to Monday
    expect(at("2026-12-19T21:00", [shop.hours[0]]).text).toBe(
      "Closed, opens 9 AM on Mon",
    );
    expect(at("2026-12-19T21:00", []).text).toBe("Closed");
  });

  it("formats times", () => {
    expect(formatTime("09:00")).toBe("9 AM");
    expect(formatTime("20:30")).toBe("8:30 PM");
  });
});
