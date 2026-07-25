import { Phone } from "lucide-react";
import {
  PHONE_LINK, PHONE_DISPLAY,
  PHONE_UA_LINK, PHONE_UA_DISPLAY,
} from "@/lib/constants";

const priceRows = [
  { type: "По Київу та Київській області", base: "Подача від 1500 грн до 3000 грн", perKm: "від 50 грн/км до 80 грн/км" },
  { type: "По областях України", base: "Подача від 1500 грн до 3000 грн", perKm: "від 50 грн/км до 80 грн/км" },
  { type: "Перевезення понад 500 км", base: "без фіксованої подачі", perKm: "від 25 грн/км" },
];

const lafetaFeatures = [
  "Одночасне перевезення кількох автомобілів на одному лафеті",
  "Ідеально для автосалонів, перегону авто, перевезення колекційних машин",
  "Ціна — уточнюється індивідуально при замовленні",
];

const poputniyFeatures = [
  "Евакуатор повертається з виконаного замовлення — забирає авто попутно",
  "Ціна значно нижча за стандартний виклик — узгоджується індивідуально",
  "Уточнюйте наявність попутного евакуатора по телефону",
];

export default function Prices({ showSecondPhone = false }: { showSecondPhone?: boolean }) {
  return (
    <section id="prices" className="bg-[#F0F4F8] py-12 lg:py-24">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1E3A5F] mb-3">
            Вартість евакуатора
          </h2>
          <p className="text-gray-500 text-sm sm:text-lg">
            Фінальна ціна уточнюється після визначення маршруту
          </p>
        </header>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 mb-6 flex items-start gap-3">
          <span className="text-xl shrink-0">⚠️</span>
          <p className="text-amber-800 text-sm sm:text-base font-medium leading-relaxed">
            <strong>Послуги маніпулятора не надаємо.</strong> Якщо вам потрібен маніпулятор — зверніться до спеціалізованих служб. Ми займаємось виключно евакуацією легкових авто, позашляховиків та мікроавтобусів до 3.5 тонн.
          </p>
        </div>

        <article className="bg-white rounded-3xl md:rounded-[40px] shadow-sm overflow-hidden border border-gray-100">
          {/* MOBILE: stacked cards (replaces cramped 3-col table) */}
          <div className="sm:hidden divide-y divide-gray-100">
            {priceRows.map((row, i) => (
              <div key={i} className="px-5 py-5">
                <h4 className="text-[#1E3A5F] font-bold text-sm mb-3 leading-snug">
                  {row.type}
                </h4>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-wide font-bold text-gray-400">
                      Подача
                    </span>
                    <span className="text-[#F97316] font-black text-sm text-right">
                      {row.base}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-wide font-bold text-gray-400">
                      За км
                    </span>
                    <span className="text-[#1E3A5F] font-black text-sm text-right">
                      {row.perKm}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP / TABLET: table, unchanged */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left border-collapse table-auto">
              <thead className="bg-[#1E3A5F] text-white">
                <tr>
                  <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider w-[40%]">Тип</th>
                  <th className="px-6 py-6 text-sm font-bold uppercase tracking-wider text-center w-[30%]">Подача</th>
                  <th className="px-8 py-6 text-sm font-bold uppercase tracking-wider text-right w-[30%]">За км</th>
                </tr>
              </thead>
              <tbody className="text-[#1E3A5F]">
                {priceRows.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="px-8 py-8 text-lg font-bold leading-tight">{row.type}</td>
                    <td className="px-6 py-8 text-center text-lg font-black text-[#F97316]">{row.base}</td>
                    <td className="px-8 py-8 text-right text-lg font-black whitespace-nowrap">{row.perKm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100 border-t border-gray-50">
            <div className="px-4 py-4 md:px-6">
              <h3 className="text-[#1E3A5F] font-black text-base md:text-xl mb-4 flex items-center gap-2">
                <span className="text-[#F97316]">TOP</span> Лафета:
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {lafetaFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                    <span className="text-[#F97316] font-bold">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-4 py-4 md:px-6">
              <h3 className="text-[#1E3A5F] font-black text-base md:text-xl mb-4 flex items-center gap-2">
                <span className="text-[#F97316]">💡</span> Попутний евакуатор:
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {poputniyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                    <span className="text-[#F97316] font-bold">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="px-4 py-8 md:px-12 md:py-12 bg-gray-50/50 border-t border-gray-100 flex flex-col items-center gap-3">
            <a
              href={PHONE_LINK}
              className="flex items-center justify-center gap-2 bg-[#F97316] text-white font-black text-sm sm:text-xl lg:text-2xl py-4 md:py-6 w-full rounded-2xl md:rounded-3xl shadow-lg shadow-orange-100 whitespace-nowrap px-2"
            >
              <Phone size={20} fill="white" strokeWidth={0} className="shrink-0 w-4 h-4 sm:w-6 sm:h-6 pointer-events-none" />
              <span>Замовити: {PHONE_DISPLAY}</span>
            </a>
            {showSecondPhone && (
              <a
                href={PHONE_UA_LINK}
                className="flex items-center justify-center gap-2 bg-white border-2 border-[#F97316] text-[#F97316] font-black text-sm sm:text-xl lg:text-2xl py-4 md:py-6 w-full rounded-2xl md:rounded-3xl whitespace-nowrap px-2"
              >
                <Phone size={20} fill="#F97316" strokeWidth={0} className="shrink-0 w-4 h-4 sm:w-6 sm:h-6 pointer-events-none" />
                <span>Замовити: {PHONE_UA_DISPLAY}</span>
              </a>
            )}
            <p className="text-center text-gray-400 text-[10px] md:text-xs uppercase font-bold tracking-widest">
              Працюємо цілодобово 24/7
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}