"use client";
import { useSyncExternalStore } from "react";
import { shop } from "@/config/shop";
import { formatTime, openStatus, todayHours } from "@/lib/hours";

// Re-check once a minute. The server snapshot is null, so the server (and prerender) shows neutral text.
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const minuteKey = () => Math.floor(Date.now() / 60_000);
const useMinute = () => useSyncExternalStore(subscribe, minuteKey, () => null);

/** Today's hours in Manila time, e.g. "9 AM to 8 PM". */
export function TodayHours() {
  const minute = useMinute();
  if (minute === null) return <>See hours below</>;
  const today = todayHours(
    shop.hours,
    new Date(minute * 60_000),
    shop.timezone,
  );
  return (
    <>
      {today
        ? `${formatTime(today.open)} to ${formatTime(today.close)}`
        : "Closed"}
    </>
  );
}

/** Marks today's row in the hours table. Renders nothing on the server and on other days. */
export function TodayTag({ label }: { label: string }) {
  const minute = useMinute();
  if (minute === null) return null;
  const now = new Date(minute * 60_000);
  if (todayHours(shop.hours, now, shop.timezone)?.label !== label) return null;
  return (
    <span
      data-today
      className="inline-block -skew-x-12 bg-foreground px-2.5 text-sm leading-6 font-semibold text-background"
    >
      <span className="inline-block skew-x-12">Today</span>
    </span>
  );
}

/** "Open now, until 8 PM" with a filled dot, or "Closed, opens 9 AM tomorrow" with a hollow one. */
export function OpenStatus() {
  const minute = useMinute();
  const status =
    minute === null
      ? { open: false, text: "See hours below" }
      : openStatus(shop.hours, new Date(minute * 60_000), shop.timezone);
  return (
    <span className="inline-flex items-center gap-2.5 font-semibold tabular-nums">
      <span
        aria-hidden="true"
        className={`size-2.5 rounded-full border-2 border-current ${status.open ? "bg-current" : ""}`}
      />
      {status.text}
    </span>
  );
}
