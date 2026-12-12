"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const themes = ["light", "dark", "system"] as const;

/**
 * All three choices in plain sight, bracketed like every button; the current
 * one is set bold, the same way the header marks the current section. The theme is
 * unknown until mount, so nothing is marked on the server render.
 */
export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  return (
    <div role="group" aria-label="Theme">
      <span className="text-muted-foreground" aria-hidden>
        theme:{" "}
      </span>
      {themes.map((value, index) => {
        const current = mounted && theme === value;
        return (
          <React.Fragment key={value}>
            <button
              type="button"
              onClick={() => setTheme(value)}
              aria-pressed={current}
              className={cn("bracketed -my-2 py-2", current && "font-bold")}
            >
              {value}
            </button>
            {index < themes.length - 1 && " "}
          </React.Fragment>
        );
      })}
    </div>
  );
}
