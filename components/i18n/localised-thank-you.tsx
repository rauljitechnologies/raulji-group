import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { CONFIRMATION_STEPS, getChrome, getFormCopy } from "@/lib/i18n/chrome";
import { localePath, type TranslatedLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";
import { SITE, telHref } from "@/lib/site";
import { H2 } from "@/lib/typography";

/**
 * The confirmation page in Hindi and Gujarati. The same rules as the English
 * one (app/(en)/thank-you/page.tsx): noindex, out of the sitemap, no lead
 * event, and nothing the visitor typed in the URL.
 */
const META: Record<TranslatedLocale, { title: string; description: string }> = {
  hi: {
    title: "आपकी पूछताछ मिल गई है | Raulji Group",
    description:
      "आपकी पूछताछ राउलजी ग्रुप की टीम तक पहुँच गई है। यहाँ देखें कि आगे क्या होगा, और ज़रूरी मामला हो तो हमसे तुरंत संपर्क कैसे करें।",
  },
  gu: {
    title: "તમારી પૂછપરછ મળી ગઈ છે | Raulji Group",
    description:
      "તમારી પૂછપરછ રાઉલજી ગ્રુપની ટીમ સુધી પહોંચી ગઈ છે. અહીં જુઓ કે આગળ શું થશે, અને તાકીદની બાબત હોય તો અમારો તરત સંપર્ક કેવી રીતે કરવો.",
  },
};

export function thankYouMetadata(locale: TranslatedLocale) {
  return pageMeta({
    ...META[locale],
    path: `/${locale}/thank-you/`,
    ogHeadline: "Enquiry received",
    noindex: true,
  });
}

export function LocalisedThankYou({ locale }: { locale: TranslatedLocale }) {
  const copy = getFormCopy(locale);
  const chrome = getChrome(locale);
  const { heading, steps } = CONFIRMATION_STEPS[locale];

  return (
    <div className="bg-white text-[1.0625rem] text-[#3a4656]">
      <section className="bg-[#0c1a2d] pb-14 pt-36 text-white md:pb-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h1 className="max-w-[44rem] text-balance text-[2rem] font-extrabold text-white sm:text-[2.75rem]">
            {copy.confirmHeading}
          </h1>
          <p className="mt-4 max-w-[38rem] text-lg leading-[1.75] text-[#c9d6e3]">{copy.confirmBody}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {copy.urgent}
            <a href={telHref} className="inline-flex items-center gap-2 font-bold hover:underline">
              <Phone className="h-4 w-4 text-[#7cc8ec]" aria-hidden="true" />
              {SITE.phone.display}
            </a>
          </p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 className={H2}>{heading}</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#329fd2] pt-5">
                <h3 className="text-xl font-bold text-[#122640]">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-[1.75]">{step.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href={localePath("/services/", locale)}
            className="mt-10 inline-flex min-h-[2.75rem] items-center gap-2 font-semibold text-[#1872a3] hover:underline"
          >
            {chrome.footer.columns[0]?.heading}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
