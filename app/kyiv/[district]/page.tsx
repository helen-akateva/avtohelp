import { kyivDistricts } from "@/lib/data/kyiv-districts";
import { generateLocationMeta } from "@/lib/generateMeta";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCall from "@/components/ui/FloatingCall";
import TrustBadges from "@/components/sections/TrustBadges";
import Prices from "@/components/sections/Prices";
import Services from "@/components/sections/Services";
import FAQ from "@/components/sections/FAQ";
import { Phone } from "lucide-react";
import {
 PHONE_LINK,
  PHONE_DISPLAY,
  VIBER_LINK,
  TELEGRAM_LINK,
  WHATSAPP_LINK,
  PHONE_UA_LINK,
  PHONE_UA_DISPLAY,
  VIBER_UA_LINK,
  TELEGRAM_UA_LINK,
  WHATSAPP_UA_LINK,
} from "@/lib/constants";
import Image from "next/image";
import ServiceZones from "@/components/sections/ServiceZones";

type Props = {
  params: Promise<{ district: string }>;
};

export async function generateStaticParams() {
  return kyivDistricts.map((d) => ({ district: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { district: slug } = await params;
  const district = kyivDistricts.find((d) => d.slug === slug);
  if (!district) return {};
  return generateLocationMeta(district.name, district.nameGen);
}

export default async function DistrictPage({ params }: Props) {
  const { district: slug } = await params;
  const district = kyivDistricts.find((d) => d.slug === slug);
  if (!district)
    return <div className="py-20 text-center">Район не знайдено</div>;

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "AvtoHelp",
    description: `Евакуатор у ${district.nameLoc} районі Києва — виклик 24/7`,
    telephone: "+380930951282",
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${district.name} район, Київ`,
    },
    openingHours: "Mo-Su 00:00-24:00",
    priceRange: "UAH",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header />
      <main className="pt-16 lg:pt-20">
        <section className="relative overflow-hidden min-h-[60vh] flex items-center bg-[#1E3A5F]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/1.webp"
              alt={`Послуги евакуатора у ${district.nameLoc} районі`}
              fill
              priority
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A5F]/95 via-[#1E3A5F]/80 to-transparent" />
          </div>
          <div className="max-w-7xl mx-auto px-4 py-16 w-full relative z-10">
            <div className="max-w-2xl flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 bg-[#F97316]/20 border border-[#F97316]/40 rounded-full px-4 py-1.5 w-fit">
                <span
                  className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse"
                  aria-hidden="true"
                />
                <span className="text-[#F97316] text-sm font-bold">
                  Київ · {district.name} район
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                Евакуатор{" "}
                <span className="text-[#F97316]">{district.name} район</span> —
                виклик 24/7
              </h1>
              <p className="text-lg text-white/80">
                Подача від <strong className="text-white">1500 грн</strong> ·{" "}
                <strong className="text-white">70 грн/км</strong> · Цілодобово
                без вихідних
              </p>
              <div className="flex flex-col gap-3 w-full sm:w-auto">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={PHONE_UA_LINK}
                    className="flex items-center justify-center gap-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-lg sm:text-xl px-6 sm:px-8 py-4 min-h-[56px] rounded-2xl shadow-xl transition-all hover:scale-[1.03] active:scale-95 w-full sm:w-auto"
                  >
                    <Phone
                      size={24}
                      className="fill-white shrink-0 pointer-events-none"
                    />
                    <span className="pointer-events-none">
                      {PHONE_UA_DISPLAY}
                    </span>
                  </a>
                  <div className="flex gap-3 items-center">
                    <a
                      href={VIBER_UA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="Viber"
                    >
                      <Image
                        src="/icons/viber.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                    <a
                      href={TELEGRAM_UA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="Telegram"
                    >
                      <Image
                        src="/icons/telegram.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                    <a
                      href={WHATSAPP_UA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="WhatsApp"
                    >
                      <Image
                        src="/icons/whatsapp.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                  </div>
                </div>

                {/* Другий номер */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={PHONE_LINK}
                    className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-extrabold text-lg sm:text-xl px-6 sm:px-8 py-4 min-h-[56px] rounded-2xl shadow-xl transition-all hover:scale-[1.03] active:scale-95 w-full sm:w-auto"
                  >
                    <Phone
                      size={24}
                      className="fill-white shrink-0 pointer-events-none"
                    />
                    <span className="pointer-events-none">{PHONE_DISPLAY}</span>
                  </a>
                  <div className="flex gap-3 items-center">
                    <a
                      href={VIBER_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="Viber"
                    >
                      <Image
                        src="/icons/viber.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                    <a
                      href={TELEGRAM_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="Telegram"
                    >
                      <Image
                        src="/icons/telegram.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 hover:scale-110 active:scale-90 transition-transform"
                      aria-label="WhatsApp"
                    >
                      <Image
                        src="/icons/whatsapp.svg"
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="pointer-events-none"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBadges />
        <Prices />
        <Services />
        <ServiceZones />

        <section className="bg-white py-12">
          <div className="max-w-4xl mx-auto px-4">
            <article className="flex flex-col gap-6">
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E3A5F]">
                Евакуатор у {district.nameLoc} районі Києва
              </h2>
              <div className="flex flex-col gap-4 text-gray-600 text-base leading-relaxed">
                <p>
                  Компанія <strong>AvtoHelp</strong> надає професійні послуги
                  евакуатора у <strong>{district.nameLoc} районі Києва</strong>{" "}
                  цілодобово — без вихідних та перерв. Середній час подачі у
                  цьому районі становить <strong>15–40 хвилин</strong>.
                </p>
                <p>
                  Ми евакуюємо легкові авто, позашляховики, мотоцикли та
                  мікроавтобуси до 3.5 тонн. Наші спеціалісти готові допомогти
                  після ДТП, при заблокованих колесах або несправній КПП. Оплата
                  здійснюється <strong>тільки після доставки автомобіля</strong>{" "}
                  — готівкою або карткою.
                </p>
              </div>
            </article>

            <aside
              className="p-6 bg-[#1E3A5F] rounded-3xl text-white text-center flex flex-col items-center gap-4 mt-10"
              aria-labelledby="cta-heading"
            >
              <p id="cta-heading" className="font-black text-xl">
                Потрібен евакуатор у {district.nameLoc} районі?
              </p>
              <p>
                Оплата виключно <strong>після доставки автомобіля</strong> до
                місця призначення. Вартість евакуатора погоджується до виїзду —
                ніяких прихованих платежів.
              </p>
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-black rounded-2xl transition-all active:scale-95 shadow-lg w-full py-4 px-2 text-lg xs:text-xl whitespace-nowrap sm:w-auto sm:px-8 sm:text-2xl"
              >
                <Phone
                  size={20}
                  className="fill-white shrink-0 pointer-events-none"
                />
                <span className="tabular-nums tracking-tight">
                  {PHONE_DISPLAY}
                </span>
              </a>
            </aside>
          </div>
        </section>

        <FAQ />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
