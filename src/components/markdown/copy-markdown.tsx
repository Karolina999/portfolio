"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useCopy } from "@/lib/use-copy";

type CopyMarkdownProps = {
  text: string;
  label: string;
  copiedLabel: string;
};

export function CopyMarkdown({ text, label, copiedLabel }: CopyMarkdownProps) {
  const { copied, copy } = useCopy(text);

  return (
    <>
      <Button size="md" onClick={copy}>
        <Icon name={copied ? "copied" : "copy"} />
        {copied ? copiedLabel : label}
      </Button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  );
}
