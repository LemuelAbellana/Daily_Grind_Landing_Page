"use client";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Back and Forward jump straight to the old position; only menu links scroll smoothly (globals.css).
  useEffect(() => {
    const instant = () => {
      const { style } = document.documentElement;
      style.scrollBehavior = "auto";
      setTimeout(() => (style.scrollBehavior = ""), 1000);
    };
    window.addEventListener("popstate", instant);
    return () => window.removeEventListener("popstate", instant);
  }, []);
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
