import Link from "next/link";

type BreadcrumbsProps = {
  label: string;
  home: { label: string; href: string };
  current: string;
};

/** Handwritten path from the home page to the current one. */
export function Breadcrumbs({ label, home, current }: BreadcrumbsProps) {
  return (
    <nav
      aria-label={label}
      className="origin-bottom-left -rotate-2 self-start font-hand text-[28px] leading-none font-bold sm:text-3xl"
    >
      <ol className="flex flex-wrap items-center gap-x-3">
        <li>
          <Link
            href={home.href}
            className="inline-flex min-h-11 items-center text-accent underline decoration-pink-line decoration-2 underline-offset-[6px] hover:decoration-accent"
          >
            {home.label}
          </Link>
        </li>
        <li aria-hidden="true" className="text-pink-line">
          /
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
