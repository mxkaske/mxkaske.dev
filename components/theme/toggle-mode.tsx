import * as React from "react";
import { useHead } from "@hamur/adapter-react";
import { Button } from "../content/button";
import toggleMode from "./toggle-mode.script.ts?script";

const themes = ["light", "dark", "system"] as const;

/**
 * All three choices in plain sight, bracketed like every button; the current
 * one is set bold, the same way the header marks the current section. Only the
 * browser knows the theme, so toggle-mode.script.ts marks it.
 */
export function ModeToggle() {
  useHead({ script: [toggleMode] });

  return (
    <div role="group" aria-label="Theme">
      <span className="text-muted-foreground" aria-hidden>
        theme:{" "}
      </span>
      {themes.map((value, index) => (
        <React.Fragment key={value}>
          <Button
            type="button"
            size="flush"
            name="theme"
            value={value}
            aria-pressed={false}
          >
            {value}
          </Button>
          {index < themes.length - 1 && " "}
        </React.Fragment>
      ))}
    </div>
  );
}
