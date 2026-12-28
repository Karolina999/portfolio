import { defaultLocale, locales } from "@/i18n/config";

/**
 * Sets the language of a page that has none in its route: the one from the
 * address if there is one, otherwise the one the browser prefers. It runs as
 * an inline script before the first paint, so it must not use anything from
 * outside its own body.
 */
export function applyPageLocale(
  supported: readonly string[],
  fallback: string,
) {
  const fromAddress = window.location.pathname.split("/")[1];
  const preferred = [fromAddress]
    .concat(navigator.languages)
    .map((tag) => tag.toLowerCase().split("-")[0])
    .find((language) => supported.includes(language));

  document.documentElement.lang = preferred || fallback;
}

export const pageLocaleScript = `(${applyPageLocale.toString()})(${JSON.stringify(locales)}, ${JSON.stringify(defaultLocale)});`;
