"use client";

import { useId, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import { textSizes } from "@/lib/apply-preferences";
import {
  resetAccessibility,
  updatePreferences,
  usePreferences,
} from "@/lib/preferences";
import styles from "./settings.module.scss";

type SettingRowProps = {
  label: string;
  children: (labelId: string) => ReactNode;
};

export function SettingRow({ label, children }: SettingRowProps) {
  const labelId = useId();

  return (
    <div className="flex min-h-[var(--row-height,44px)] items-center justify-between gap-4 border-t border-line font-medium">
      <span id={labelId}>{label}</span>
      {children(labelId)}
    </div>
  );
}

type SwitchRowProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function SwitchRow({ label, checked, onChange }: SwitchRowProps) {
  return (
    <SettingRow label={label}>
      {(labelId) => (
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-labelledby={labelId}
          className={styles.switch}
          onClick={() => onChange(!checked)}
        />
      )}
    </SettingRow>
  );
}

const letterSizes = {
  "100": "text-[13px]",
  "112": "text-base",
  "125": "text-xl",
};

type AccessibilitySettingsProps = {
  labels: Dictionary["accessibility"];
};

/** Titled group of options with a reset, used on desktop and in the menu. */
export function AccessibilitySettings({ labels }: AccessibilitySettingsProps) {
  const { highContrast, reduceMotion, plainFont, textSize } = usePreferences();

  return (
    <div role="group" aria-label={labels.title}>
      <p className="mb-2.5 font-display text-[19px] font-semibold">
        {labels.title}
      </p>
      <SwitchRow
        label={labels.highContrast}
        checked={highContrast}
        onChange={(checked) => updatePreferences({ highContrast: checked })}
      />
      <SwitchRow
        label={labels.reduceMotion}
        checked={reduceMotion}
        onChange={(checked) => updatePreferences({ reduceMotion: checked })}
      />
      <SwitchRow
        label={labels.plainFont}
        checked={plainFont}
        onChange={(checked) => updatePreferences({ plainFont: checked })}
      />
      <SettingRow label={labels.textSize}>
        {(labelId) => (
          <div role="group" aria-labelledby={labelId} className="flex gap-1.5">
            {textSizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-label={`${size}%`}
                aria-pressed={size === textSize}
                className={cx(styles.option, letterSizes[size])}
                onClick={() => updatePreferences({ textSize: size })}
              >
                A
              </button>
            ))}
          </div>
        )}
      </SettingRow>
      <button
        type="button"
        className="mt-1.5 cursor-pointer px-0.5 py-2 text-sm font-bold text-accent underline underline-offset-4"
        onClick={resetAccessibility}
      >
        {labels.reset}
      </button>
    </div>
  );
}
