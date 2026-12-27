import { notFound } from "next/navigation";
import { Intro } from "@/components/intro/intro";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:py-24">
      <Intro content={getDictionary(lang).hero} />
    </main>
  );
}
