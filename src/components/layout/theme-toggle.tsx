"use client";

import { Icon } from "@/components/ui/icon";
import { ToggleButton } from "@/components/ui/button";
import { updatePreferences, usePreferences } from "@/lib/preferences";

type ThemeToggleProps = {
  label: string;
};

export function ThemeToggle({ label }: ThemeToggleProps) {
  const dark = usePreferences().theme === "dark";

  return (
    <ToggleButton
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      shadow="accent"
      onClick={() => updatePreferences({ theme: dark ? "light" : "dark" })}
    >
      {/* Chosen in CSS, so the right icon shows before React loads. */}
      <Icon name="moon" size={20} className="dark:hidden" />
      <Icon name="sun" size={20} className="hidden dark:block" />
    </ToggleButton>
  );
}
