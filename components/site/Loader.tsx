import { INTRO_MS } from "@/lib/intro";
import LogoDraw from "./LogoDraw";

// Full-screen intro. Exit is pure CSS (.loader in globals.css) so it can never get stuck.
export default function Loader() {
  return (
    <div
      aria-hidden="true"
      className="loader fixed inset-0 z-[100] flex items-center justify-center bg-background text-foreground"
      style={{ "--intro": `${INTRO_MS}ms` } as React.CSSProperties}
    >
      <LogoDraw className="w-48 sm:w-64" />
    </div>
  );
}
