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
  barber: { name: "Niko", surname: "Balante", role: "Barber and owner" },
  pricePhp: 120, // one price for every service; the whole site reads it from here
  // Bisaya lines in the shop's own voice. TODO confirm with Niko (a local should check the Bisaya)
  bisaya: {
    promise: "Gwapo ka pag-uli.", // "You go home looking good." (not "mogawas": it doubles as slang)
    regulars: "Ingon sa among suki", // "What our regulars say"
    goodbye: "Kita ta sa shop!", // "See you at the shop!"
  },
  quietTimes: "Weekday mornings", // TODO confirm with Niko
  address: {
    street: "Molave St",
    locality: "Tugbok",
    city: "Davao City",
    region: "Davao del Sur",
    country: "PH",
  },
  landmark: "", // TODO confirm with Niko ("near ___, Tugbok")
  geo: { latitude: 7.0750081, longitude: 125.5050586 },
  // The shop's own Google Maps page.
  mapUrl:
    "https://www.google.com/maps/place/DAILY+GRIND/@7.0750081,125.5050586,17z/data=!4m6!3m5!1s0x32f912722e90ccb3:0x5d55ea0415d91d4!8m2!3d7.0750081!4d125.5050586!16s%2Fg%2F11jzzcs30l",
  // The same place as a map to show on the page (no API key). cid = 0x5d55ea0415d91d4 from the link above, as a normal number.
  mapEmbedUrl:
    "https://www.google.com/maps?cid=420346182613438932&z=17&hl=en&output=embed",
  phone: "", // TODO confirm with Niko. Empty hides the call link, e.g. "0917 123 4567"
  phoneIntl: "", // TODO confirm with Niko (same number, +63 form)
  messenger: "https://m.me/dugcot.pogs", // the owner's own account
  facebook: "https://www.facebook.com/dugcot.pogs",
  instagram: "", // TODO confirm with Niko. Empty hides the link
  tiktok: "", // TODO confirm with Niko (no handle yet)
  payments: ["Cash", "GCash"], // TODO confirm with Niko (GCash)
  timezone: "Asia/Manila",
  // TODO confirm with Niko: placeholder hours, lunch break, days off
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
