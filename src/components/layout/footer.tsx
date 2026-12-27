import { Icon } from "@/components/ui/icon";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Signature } from "./signature";

type FooterProps = {
  labels: Dictionary["footer"];
};

export function Footer({ labels }: FooterProps) {
  return (
    <footer className="flex flex-col gap-5 border-t border-line pt-5 pb-7 text-sm text-muted md:flex-row md:items-end md:justify-between md:pt-7 md:pb-10 md:text-[15px]">
      <div aria-hidden="true" className="md:hidden">
        <Signature className="origin-bottom-left text-[32px]" />
      </div>
      <a
        href="#top"
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border-[1.5px] border-ink px-3.5 text-sm font-semibold text-ink hover:bg-tint md:hidden"
      >
        <Icon name="arrow-up" size={16} />
        {labels.backToTop}
      </a>
      <div className="flex flex-col gap-3">
        <div aria-hidden="true" className="hidden md:block">
          <Signature className="origin-bottom-left text-[40px]" />
        </div>
        <p>© 2026 Karolina Średniawa</p>
      </div>
      <p className="-mt-4 md:mt-0">{labels.credit}</p>
    </footer>
  );
}
