import { shop } from "@/config/shop";

/** Phone-only bottom bar: the two main actions always in reach. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:hidden">
      <a
        href={shop.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline"
      >
        Directions
      </a>
      <a
        href={shop.messenger}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        Message
      </a>
    </div>
  );
}
