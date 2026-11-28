"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, MapPin, Phone, ShieldCheck, Send } from "lucide-react";

const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

const PACKAGES = [
  {
    id: "ppf-front",
    name: "Зона риска PPF",
    warranty: "Гарантия до 10 лет",
    coverage: "Капот, передние крылья, бампер, фары, стойки, зеркала и кромки дверей",
    details: [
      "Самовосстанавливающийся полиуретан премиум-сегмента",
      "Скрытый подворот без видимых стыков и следов разбора",
      "Официальный сертификат студии на защиту ЛКП",
    ],
  },
  {
    id: "full-armor",
    name: "Полный кузов в пленку",
    warranty: "Гарантия 5 - 10 лет",
    coverage: "Глянцевый или сатиновый полиуретан + антихром и защита оптики",
    details: [
      "100% кузовных элементов в открытом боксе Open Space",
      "Глубокая подготовка ЛКП и обезжиривание перед оклейкой",
      "Поддержка внешнего вида на весь срок владения авто",
    ],
  },
  {
    id: "ceramic-gloss",
    name: "Полировка + Керамика 9H",
    warranty: "Гарантия от 2 лет",
    coverage: "Восстановительная многоступенчатая полировка, керамика и гидрофоб",
    details: [
      "Глубокий мокрый блеск и удаление паутины до 95%",
      "Защита от реагентов, битума и выгорания на солнце",
      "Обработка стекол антидождем и консервация дисков",
    ],
  },
  {
    id: "interior-spa",
    name: "Детейлинг салона и озонация",
    warranty: "Выполнение за 1 день",
    coverage: "Деликатная чистка кожи Nappa, алькантары, пропитка и защита матом",
    details: [
      "Устранение засаленности и возвращение заводской матовости кожи",
      "Антибактериальная озонация климатической системы",
      "Консервация декоративных вставок рояльного лака пленкой",
    ],
  },
];

export default function BigBossShowcase() {
  const [selectedId, setSelectedId] = useState(PACKAGES[0].id);
  const [carModel, setCarModel] = useState("");
  const active = PACKAGES.find((p) => p.id === selectedId) ?? PACKAGES[0];

  const tgText = encodeURIComponent(
    `Здравствуйте! Интересует расчет в BIG BOSS: ${active.name}${
      carModel.trim() ? `, авто: ${carModel.trim()}` : ""
    }`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0F12] text-[#F8FAFC]">
      <header className="sticky top-0 z-40 bg-[#0D0F12]/90 backdrop-blur-md border-b border-[#262B35]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3">
            <span className="w-2.5 h-8 bg-[#E11D48] inline-block shrink-0" />
            <div className="leading-none">
              <span className="font-display text-xl sm:text-2xl tracking-[0.06em] uppercase whitespace-nowrap block">
                BIG BOSS
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#94A3B8] whitespace-nowrap block mt-1">
                Казань · Аделя Кутуя, 106Б
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
            <a href="#packages" className="hover:text-white transition-colors">
              Комплексы
            </a>
            <a href="#standards" className="hover:text-white transition-colors">
              Стандарты
            </a>
            <a href="#visit" className="hover:text-white transition-colors">
              Бокс и запись
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:+78435282424"
              className="hidden sm:inline-block text-xs tabular-nums tracking-[0.1em] text-[#E2E8F0] hover:text-[#E11D48] transition-colors whitespace-nowrap"
            >
              +7 (843) 528-24-24
            </a>
            <a
              href={`https://t.me/BIG_CAR_BOSS?text=${tgText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#E11D48] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#BE123C] transition-colors whitespace-nowrap"
            >
              Записаться в Telegram
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0.9, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[#E11D48] font-semibold">
                Премиум-детейлинг в Казани
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] tracking-[-0.02em] font-semibold">
                Защита и реставрация автомобилей VIP-уровня
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#94A3B8] max-w-xl">
                537 видов детейлинг-услуг от мастеров с опытом от 5 лет в формате
                Open Space. Работаем строго по записи, выдаем именной сертификат
                гарантии на срок от 2 до 10 лет.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#packages"
                  className="px-7 py-4 bg-white text-[#0D0F12] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E11D48] hover:text-white transition-colors"
                >
                  Подобрать комплекс
                </a>
                <a
                  href="https://wa.me/79915105313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 border border-[#334155] text-xs uppercase tracking-[0.18em] text-[#E2E8F0] hover:border-white transition-colors"
                >
                  Написать в WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.9, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden border border-[#262B35] bg-[#15181E] aspect-[16/10] group">
                <Image
                  src={asset("/images/hero-detailing.webp")}
                  alt="Автомобиль в студии детейлинга BIG BOSS Казань"
                  width={1376}
                  height={768}
                  priority
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Interactive Zone Protection Selector */}
        <section id="packages" className="py-20 lg:py-28 bg-[#15181E] border-y border-[#262B35]">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#E11D48] font-semibold">
                Конфигуратор защиты
              </p>
              <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] font-semibold">
                Выберите задачу под ваш автомобиль
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                {PACKAGES.map((pkg) => {
                  const isSel = pkg.id === active.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedId(pkg.id)}
                      className={`p-6 text-left border transition-colors cursor-pointer ${
                        isSel
                          ? "bg-[#0D0F12] border-[#E11D48] text-white"
                          : "bg-[#111419] border-[#262B35] text-[#CBD5E1] hover:border-[#475569]"
                      }`}
                    >
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-[#E11D48] mb-1">
                        {pkg.warranty}
                      </span>
                      <span className="font-display text-xl font-semibold block">
                        {pkg.name}
                      </span>
                      <span className="text-sm text-[#94A3B8] mt-1 block">
                        {pkg.coverage}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-[#0D0F12] border border-[#262B35] p-8 sm:p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4 border-b border-[#262B35] pb-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#E11D48]">
                        {active.warranty}
                      </p>
                      <h3 className="font-display text-3xl mt-1">{active.name}</h3>
                    </div>
                    <ShieldCheck className="w-8 h-8 text-[#E11D48] shrink-0" />
                  </div>

                  <p className="text-base text-[#CBD5E1]">{active.coverage}</p>

                  <ul className="space-y-3 text-sm text-[#E2E8F0]">
                    {active.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#262B35] space-y-4">
                  <label
                    htmlFor="car-input"
                    className="block text-xs uppercase tracking-[0.18em] text-[#94A3B8]"
                  >
                    Марка и модель авто для точной сметы
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      id="car-input"
                      type="text"
                      placeholder="Например: BMW X5 G05 / Porsche Cayenne"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="flex-1 bg-[#15181E] border border-[#334155] px-4 py-3.5 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#E11D48]"
                    />
                    <a
                      href={`https://t.me/BIG_CAR_BOSS?text=${tgText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#E11D48] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#BE123C] transition-colors whitespace-nowrap"
                    >
                      Узнать цену в Telegram
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Standards */}
        <section id="standards" className="py-20 lg:py-28">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Open Space контроль",
                desc: "Открытая рабочая зона: вы видите каждый этап работы с автомобилем без закрытых боксов и скрытых замен материалов.",
              },
              {
                num: "02",
                title: "Лаунж, детская, комфорт",
                desc: "Пока мастера работают с машиной, гости отдыхают в комфортной лаунж-зоне без ожидания в очереди благодаря записи по времени.",
              },
              {
                num: "03",
                title: "Сертификат и честная гарантия",
                desc: "На все работы и защитные покрытия выдается документальная гарантия студии сроком от 2 до 10 лет.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="border border-[#262B35] bg-[#15181E] p-8 space-y-4"
              >
                <span className="font-display text-3xl text-[#E11D48] tabular-nums block">
                  {item.num}
                </span>
                <h3 className="font-display text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="visit"
        className="mt-auto bg-[#15181E] border-t border-[#262B35] py-16"
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <span className="font-display text-2xl uppercase tracking-[0.06em] block whitespace-nowrap">
              BIG BOSS Detailing
            </span>
            <p className="text-sm text-[#94A3B8] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
              <span>г. Казань, ул. Аделя Кутуя, 106Б (Ежедневно: 10:00 - 23:00)</span>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-[#94A3B8] mb-3">
              Прямые телефоны студии
            </p>
            <a
              href="tel:+78435282424"
              className="flex items-center gap-2 text-white hover:text-[#E11D48] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E11D48]" />
              +7 (843) 528-24-24
            </a>
            <a
              href="tel:+79673701818"
              className="flex items-center gap-2 text-[#CBD5E1] hover:text-[#E11D48] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#94A3B8]" />
              +7 (967) 370-18-18
            </a>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
              Быстрая связь
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://t.me/BIG_CAR_BOSS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E11D48] text-white text-xs uppercase tracking-[0.14em] font-semibold"
              >
                <Send className="w-3.5 h-3.5" />
                Telegram
              </a>
              <a
                href="https://wa.me/79915105313"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#334155] text-white text-xs uppercase tracking-[0.14em]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
