export type Hours = {
  label: string;
  days: readonly number[]; // 0 = Sunday ... 6 = Saturday
  schema: readonly string[]; // schema.org DayOfWeek names (openingHoursSpecification wants these, not "Mo")
  open: string; // "HH:MM", 24h, Asia/Manila
  close: string;
};

export const shop = {
  name: "Daily Grind",
  tagline: "Fresh cuts, every day.",
  barber: { name: "Nico", role: "Barber and owner" },
  walkInNote: "Walk-ins only. No appointments. First come, first served.",
  bisaya: "Walk in lang, walay appointment.", // TODO confirm with Nico (a local should check the Bisaya)
  cutTime: "about 30 min", // TODO confirm with Nico
  quietTimes: "Weekday mornings", // TODO confirm with Nico
  address: {
    street: "Molave St",
    locality: "Tugbok",
    city: "Davao City",
    region: "Davao del Sur",
    country: "PH",
  },
  landmark: "", // TODO confirm with Nico ("near ___, Tugbok")
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Molave+St+Tugbok+Davao+City",
  phone: "0917 000 0000", // TODO confirm with Nico (placeholder)
  phoneIntl: "+639170000000", // TODO confirm with Nico (same number, +63 form)
  messenger: "https://m.me/dailygrind", // TODO confirm with Nico (placeholder)
  facebook: "https://facebook.com/dailygrind", // TODO confirm with Nico (placeholder)
  instagram: "https://instagram.com/dailygrind", // TODO confirm with Nico (placeholder)
  tiktok: "", // TODO confirm with Nico (no handle yet)
  payments: ["Cash", "GCash"], // TODO confirm with Nico (GCash)
  timezone: "Asia/Manila",
  // TODO confirm with Nico: placeholder hours, lunch break, days off
  hours: [
    {
      label: "Mon to Sat",
      days: [1, 2, 3, 4, 5, 6],
      schema: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      open: "09:00",
      close: "20:00",
    },
    {
      label: "Sun",
      days: [0],
      schema: ["Sunday"],
      open: "10:00",
      close: "18:00",
    },
  ],
} as const;

export const fullAddress = `${shop.address.street}, ${shop.address.locality}, ${shop.address.city}`;

export const messengerLink = (text: string) =>
  `${shop.messenger}?text=${encodeURIComponent(text)}`;
