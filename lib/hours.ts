import type { Hours } from "@/config/shop";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Day (0 = Sunday) and minutes since midnight for `date` in the given time zone. */
function zonedNow(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: DAYS.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export function hoursFor(hours: readonly Hours[], day: number) {
  return hours.find((h) => h.days.includes(day));
}

export function todayHours(
  hours: readonly Hours[],
  date: Date,
  timeZone = "Asia/Manila",
) {
  return hoursFor(hours, zonedNow(date, timeZone).day);
}

/** "09:00" -> "9 AM", "20:30" -> "8:30 PM" */
export function formatTime(hhmm: string) {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const suffix = h < 12 ? "AM" : "PM";
  const h12 = h % 12 || 12;
  return m
    ? `${h12}:${String(m).padStart(2, "0")} ${suffix}`
    : `${h12} ${suffix}`;
}
