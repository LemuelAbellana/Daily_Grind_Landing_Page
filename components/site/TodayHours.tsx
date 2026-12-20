"use client";
import { useSyncExternalStore } from "react";
import { shop } from "@/config/shop";
import { formatTime, todayHours } from "@/lib/hours";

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
