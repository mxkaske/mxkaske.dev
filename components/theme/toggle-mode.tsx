"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/content/button";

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
            <Button
              type="button"
              size="flush"
              onClick={() => setTheme(value)}
              aria-pressed={current}
            >
              {value}
            </Button>
            {index < themes.length - 1 && " "}
          </React.Fragment>
        );
      })}
    </div>
  );
}
