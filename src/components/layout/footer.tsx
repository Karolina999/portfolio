import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Signature } from "./signature";

const linkClass =
  "min-h-11 items-center gap-2 rounded-full border-[1.5px] border-ink px-3.5 text-sm font-semibold text-ink hover:bg-tint";

type FooterProps = {
  locale: Locale;
  labels: Dictionary["footer"];
};

export function Footer({ locale, labels }: FooterProps) {
  return (
    <footer className="grid gap-5 border-t border-line pt-5 pb-7 text-sm text-muted md:grid-cols-[1fr_auto] md:items-end md:gap-y-3 md:pt-7 md:pb-10 md:text-[15px]">
      <div aria-hidden="true">
        <Signature className="origin-bottom-left text-[32px] md:text-[40px]" />
      </div>
      <div className="flex flex-wrap gap-2.5 md:justify-end">
        <Link
          href={`/${locale}/markdown`}
          className={`inline-flex ${linkClass}`}
        >
          <Icon name="code" size={16} />
          {labels.viewAsMarkdown}
        </Link>
        <a href="#top" className={`inline-flex md:hidden ${linkClass}`}>
          <Icon name="arrow-up" size={16} />
          {labels.backToTop}
        </a>
      </div>
      <p>© 2026 Karolina Średniawa</p>
      <p className="-mt-4 md:mt-0 md:text-right">{labels.credit}</p>
    </footer>
  );
}
