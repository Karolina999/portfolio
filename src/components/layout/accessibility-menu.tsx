"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AccessibilitySettings } from "@/components/preferences/settings";
import { ToggleButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { resetAccessibility } from "@/lib/preferences";

type AccessibilityMenuProps = {
  labels: Dictionary["accessibility"];
};

export function AccessibilityMenu({ labels }: AccessibilityMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative z-30">
      <ToggleButton
        ref={buttonRef}
        aria-label={labels.open}
        title={labels.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <Icon name="accessibility" size={22} />
      </ToggleButton>
      <div
        id={panelId}
        role="group"
        aria-label={labels.title}
        hidden={!open}
        className="absolute top-[calc(100%+14px)] right-0 w-[300px] rounded-[20px] border-2 border-ink bg-surface px-[18px] pt-[18px] pb-3.5 text-[15px] leading-[1.3] shadow-[4px_4px_0_var(--accent)]"
      >
        <p className="mb-2.5 font-display text-[19px] font-semibold">
          {labels.title}
        </p>
        <AccessibilitySettings labels={labels} />
        <button
          type="button"
          className="mt-1.5 cursor-pointer px-0.5 py-2 text-sm font-bold text-accent underline underline-offset-4"
          onClick={resetAccessibility}
        >
          {labels.reset}
        </button>
      </div>
    </div>
  );
}
