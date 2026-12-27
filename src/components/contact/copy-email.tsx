"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { EMAIL } from "./contact-data";

type CopyEmailProps = {
  label: string;
  copiedLabel: string;
};

export function CopyEmail({ label, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Blocked by the browser; the address next to it can still be selected.
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={copy}
        className="-mr-2.5 inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-full px-2.5 text-sm font-medium hover:text-accent"
      >
        {copied ? (
          <>
            {/* The whole label would break the address on phones. */}
            <Icon name="check" className="text-accent sm:hidden" />
            <span className="hidden sm:inline">{copiedLabel}</span>
          </>
        ) : (
          <Icon name="copy" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  );
}
