import type { ComponentProps } from "react";
import { Icon } from "./icon";

type ExternalLinkProps = Omit<ComponentProps<"a">, "className">;

/** Text link to another site, opened in a new tab. */
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener"
      className="group inline-flex min-h-11 items-center gap-1 font-bold text-accent underline decoration-[1.5px] underline-offset-4 hover:decoration-pink-line hover:decoration-[3px]"
      {...props}
    >
      {children}
      <Icon
        name="arrow-up-right"
        size={18}
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
