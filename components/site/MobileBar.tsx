import { shop } from "@/config/shop";

/** Phone-only bottom bar: the two main actions always in reach. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:hidden">
      <a
        href={shop.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary gap-2 px-3"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        Directions
      </a>
      <a
        href={shop.messenger}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline gap-2 px-3"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M4 4h16v12H11l-5 4v-4H4Z" />
        </svg>
        Message
      </a>
    </div>
  );
}
