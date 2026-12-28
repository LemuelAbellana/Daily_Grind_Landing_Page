import type { Product } from "@/data/products";

const SHINE = ["matte", "low", "medium", "high"] as const;

// Phones: label, bar and value on one line, so the bars line up from product to product. Wider: bar underneath.
function Meter({
  label,
  value,
  max,
  text,
}: {
  label: string;
  value: number;
  max: number;
  text: string;
}) {
  return (
    <div className="flex items-center gap-x-2 max-sm:text-sm sm:flex-wrap sm:justify-between sm:gap-y-2">
      <span className="font-semibold max-sm:w-10">{label}</span>
      <span
        aria-hidden="true"
        className="flex flex-1 gap-1 px-0.5 sm:order-last sm:basis-full"
      >
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            className={`h-3 flex-1 -skew-x-12 border border-foreground sm:h-4 ${i < value ? "bg-foreground" : ""}`}
          />
        ))}
      </span>
      <span className="text-muted-foreground max-sm:w-14 max-sm:text-right">
        <span className="inline-block first-letter:uppercase">{text}</span>
      </span>
    </div>
  );
}

export default function Meters({ p }: { p: Product }) {
  return (
    <div className="space-y-1.5 sm:space-y-4">
      <Meter label="Hold" value={p.hold} max={5} text={`${p.hold} of 5`} />
      <Meter
        label="Shine"
        value={SHINE.indexOf(p.shine) + 1}
        max={4}
        text={p.shine}
      />
    </div>
  );
}
