import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getPhotoFn } from "@/lib/images";
import { ourServicesIntro, undertakeHeading, undertakeList } from "@/lib/our-services";
import { Container } from "@/components/ui/Container";

/**
 * "Our Services" laid out like the company profile (brochure page 3):
 * green uppercase title with a thin green underline, the two intro
 * paragraphs, and "We undertake all kinds" with hollow green square bullets,
 * on a pale painted-wall background with the brochure's plants along the
 * bottom. Only the page language is shown; on Arabic pages the layout mirrors.
 */
export async function OurServices({ locale, t, as: Tag = "h2" }: { locale: Locale; t: Dictionary; as?: "h1" | "h2" }) {
  const bg = (await getPhotoFn())("servicesBackground", locale).src;
  // Only the page language is shown; the other language is one click away in the header switch.
  const order: Locale[] = [locale];
  const fontOf = (l: Locale) => (l === "ar" ? "font-ar" : "font-en");
  const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(90deg,#fdfdfb_0%,#f7f8f8_70%,#dfe5e8_100%)] rtl:bg-[linear-gradient(270deg,#fdfdfb_0%,#f7f8f8_70%,#dfe5e8_100%)] md:bg-[linear-gradient(90deg,#fdfdfb_0%,#fbfbfa_55%,#f2f3f3_70%,#cdd6da_82%,#93a8b0_93%,#627c84_100%)] md:rtl:bg-[linear-gradient(270deg,#fdfdfb_0%,#fbfbfa_55%,#f2f3f3_70%,#cdd6da_82%,#93a8b0_93%,#627c84_100%)]">
      <Container className="relative z-10 pt-16 md:pt-24">
        <div className="max-w-5xl">
          {/* Title: OUR SERVICES خدماتنا, thin green underline */}
          <Tag className="inline-flex flex-wrap items-baseline gap-x-3 border-b-2 border-leaf pb-1.5 text-leaf-dark">
            {order.map((l) => (
              <span key={l} lang={l} dir={dirOf(l)} className={`${fontOf(l)} text-3xl font-bold tracking-wide uppercase sm:text-[2.4rem]`}>
                {t.titles.services.primary}
              </span>
            ))}
          </Tag>

          {/* Intro: page language first, then the other language */}
          {order.map((l, i) => (
            <div key={l} lang={l} dir={dirOf(l)} className={`${fontOf(l)} ${i === 0 ? "mt-8" : "mt-7"} space-y-5 text-lg leading-[1.75] text-ink sm:text-[1.2rem]`}>
              {ourServicesIntro[l].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}

          {/* We undertake all kinds — two lists side by side */}
          <div className="mt-12 max-w-3xl">
            {order.map((l) => (
              <div key={l} lang={l} dir={dirOf(l)} className={fontOf(l)}>
                <h3 className="text-xl font-bold tracking-wider text-leaf-dark uppercase sm:text-2xl">{undertakeHeading[l]}</h3>
                <ul className="mt-5 space-y-3">
                  {undertakeList.map((s) => (
                    <li key={s.label.en}>
                      <Link href={href(locale, `/services/${s.slug}`)} className="group inline-flex items-center gap-3.5 text-lg text-ink transition-colors hover:text-brand sm:text-[1.2rem]">
                        <span className="size-3.5 shrink-0 border-[2.5px] border-leaf transition-colors group-hover:bg-leaf" aria-hidden="true" />
                        <span className="group-hover:underline group-hover:decoration-leaf group-hover:underline-offset-4">{s.label[l]}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </Container>

      {/* Plants along the bottom (from the brochure page), fading into the wall */}
      <div className="pointer-events-none relative mt-4 aspect-[2000/701] max-h-[460px] w-full">
        <Image
          src={bg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom rtl:-scale-x-100 [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%)]"
        />
      </div>
    </section>
  );
}
