"use client";

import { useRef } from "react";
import {
  AccessibilitySettings,
  SettingRow,
  SwitchRow,
} from "@/components/preferences/settings";
import settingsStyles from "@/components/preferences/settings.module.scss";
import { ToggleButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { sectionIds } from "@/lib/sections";
import { updatePreferences, usePreferences } from "@/lib/preferences";
import { LanguageLinks } from "./language-links";
import styles from "./mobile-menu.module.scss";

type MobileMenuProps = {
  locale: Locale;
  labels: Pick<Dictionary, "nav" | "menu" | "accessibility">;
};

export function MobileMenu({ locale, labels }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { theme } = usePreferences();
  const { nav, menu, accessibility } = labels;
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ToggleButton
        aria-label={menu.title}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Icon name="menu" size={22} strokeWidth={2.2} />
      </ToggleButton>
      <dialog
        ref={dialogRef}
        aria-label={menu.title}
        className={styles.drawer}
        onClick={(event) => {
          // Only the backdrop reports the dialog itself as the target.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="flex min-h-full flex-col gap-[22px] px-5 pt-5 pb-7 leading-[1.3]">
          <div className="flex items-center justify-between">
            <p className="font-hand text-[34px] leading-none font-bold text-accent">
              {menu.title}
            </p>
            <ToggleButton aria-label={menu.close} onClick={close}>
              <Icon name="close" size={20} strokeWidth={2.2} />
            </ToggleButton>
          </div>
          <nav aria-label={menu.title} className="border-b-[1.5px] border-ink">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`/${locale}#${id}`}
                className="flex min-h-[52px] items-center border-t-[1.5px] border-ink font-display text-2xl font-semibold"
                onClick={close}
              >
                {nav[id]}
              </a>
            ))}
          </nav>
          <div className="[--row-height:52px] [&>:first-child]:border-t-0">
            <SettingRow label={menu.language}>
              {() => (
                <LanguageLinks
                  locale={locale}
                  label={menu.language}
                  className="flex gap-1.5"
                  linkClassName={settingsStyles.option}
                />
              )}
            </SettingRow>
            <SwitchRow
              label={menu.darkMode}
              checked={theme === "dark"}
              onChange={(dark) =>
                updatePreferences({ theme: dark ? "dark" : "light" })
              }
            />
          </div>
          <div className="border-t-[1.5px] border-ink pt-5 [--row-height:52px]">
            <AccessibilitySettings labels={accessibility} />
          </div>
        </div>
      </dialog>
    </>
  );
}
