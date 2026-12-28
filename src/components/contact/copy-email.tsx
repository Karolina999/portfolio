"use client";

import { Icon } from "@/components/ui/icon";
import { useCopy } from "@/lib/use-copy";
import { EMAIL } from "./contact-data";

type CopyEmailProps = {
  label: string;
  copiedLabel: string;
};

export function CopyEmail({ label, copiedLabel }: CopyEmailProps) {
  const { copied, copy } = useCopy(EMAIL);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={copy}
        className="-mr-2.5 inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:text-accent"
      >
        {/* An icon only, as a label would push the address to two lines. */}
        <Icon
          name={copied ? "copied" : "copy"}
          size={20}
          className={copied ? "text-success" : undefined}
        />
      </button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  );
}
