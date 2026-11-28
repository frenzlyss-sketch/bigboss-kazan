"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Droplets,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

const BODY_CLASSES = [
  { id: "sedan", label: "Седан / Купе", boxTimeShift: 0 },
  { id: "crossover", label: "Кроссовер", boxTimeShift: 1 },
  { id: "suv", label: "Внедорожник / VIP-вэн", boxTimeShift: 1 },
] as const;

const PACKAGES = [
  {
    id: "ppf-front",
    name: "Зона риска PPF",
    warranty: "Сертификат до 10 лет",
    baseDays: "1 - 2 дня в боксе",
    extendedDays: "2 дня в боксе",
    material: "Самовосстанавливающийся полиуретан 190 - 210 мкм",
    coverage: "Капот, передние крылья, бампер, оптика, стойки, зеркала и кромки дверей.",
    details: [
      "Оптически прозрачный полиуретан без шагрени и желтизны",
      "Скрытый подворот пленки по заводским зазорам без стыков",
      "Термоусадка мелких царапин под солнцем или теплой водой",
    ],
  },
  {
    id: "full-armor",
    name: "Полный кузов в полиуретан",
    warranty: "Сертификат 5 - 10 лет",
    baseDays: "3 - 4 дня в боксе",
    extendedDays: "4 - 5 дней в боксе",
    material: "Глянцевый или матовый сатиновый полиуретан + антихром",
    coverage: "100% окрашенных элементов, фары, стойки рояльного лака и погрузочные зоны.",
    details: [
      "Многоэтапная очистка и коррекция ЛКП перед нанесением",
      "Цельный раскрой с сохранением заводской геометрии кузова",
      "Защита от гравия, реагентов, пескоструя и парковочных притертостей",
    ],
  },
  {
    id: "ceramic-gloss",
    name: "Полировка + Керамика 9H",
    warranty: "Сертификат от 2 лет",
    baseDays: "1 - 2 дня в боксе",
    extendedDays: "2 - 3 дня в боксе",
    material: "Многоступенчатая полировка + два слоя керамики и топ-коат",
    coverage: "Восстановление глубины цвета, гидрофобный барьер и обработка стекол.",
    details: [
      "Удаление до 95% голограмм, паутины и следов автоматических моек",
      "Выраженный эффект мокрого блеска на темных и светлых тонах",
      "Облегченная мойка: вода, пыль и реагенты сходят с кузова потоком",
    ],
  },
  {
    id: "interior-spa",
    name: "Детейлинг и озонация салона",
    warranty: "Контроль выдачи за 1 день",
    baseDays: "1 день в боксе",
    extendedDays: "1 - 2 дня в боксе",
    material: "Нейтральные составы для Nappa, алькантары и матового шпона",
    coverage: "Бережная чистка, увлажнение кожи, озонация воздуховодов и консервация вставок.",
    details: [
      "Возвращение заводской матовой фактуры коже без жирного блеска",
      "Консервация глянцевых панелей салона защитной антигравийной пленкой",
      "Удаление запахов и стерилизация климатической системы озоном",
    ],
  },
] as const;

export default function BigBossShowcase() {
  const [bodyId, setBodyId] = useState<(typeof BODY_CLASSES)[number]["id"]>("sedan");
  const [selectedId, setSelectedId] = useState<(typeof PACKAGES)[number]["id"]>("ppf-front");
  const [carModel, setCarModel] = useState("");

  const activeBody = BODY_CLASSES.find((b) => b.id === bodyId) ?? BODY_CLASSES[0];
  const active = PACKAGES.find((p) => p.id === selectedId) ?? PACKAGES[0];
  const durationText = activeBody.boxTimeShift > 0 ? active.extendedDays : active.baseDays;

  const inquiryText = encodeURIComponent(
    `Здравствуйте! Заявка в BIG BOSS (Казань): ${active.name}, кузов: ${activeBody.label}${
      carModel.trim() ? `, автомобиль: ${carModel.trim()}` : ""
    }`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#EBECEE] text-[#1B1D20]">
      <header className="sticky top-0 z-40 bg-[#EBECEE]/92 backdrop-blur-md border-b border-[#D4D6DA]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-10 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3.5 focus:outline-none">
            <span className="w-8 h-8 rounded-[4px] bg-[#1E2023] text-[#F7F7F8] flex items-center justify-center font-display text-xs font-semibold tracking-tight shrink-0">
              BB
            </span>
            <div className="leading-none">
              <span className="font-display text-base sm:text-lg tracking-[0.04em] font-semibold whitespace-nowrap block text-[#1B1D20]">
                BIG BOSS
              </span>
              <span className="text-[11px] text-[#5B6068] whitespace-nowrap block mt-1">
                Казань, Аделя Кутуя, 106Б
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm text-[#5B6068]">
            <a href="#packages" className="hover:text-[#1B1D20] transition-colors whitespace-nowrap">
              Комплексы
            </a>
            <a href="#craft" className="hover:text-[#1B1D20] transition-colors whitespace-nowrap">
              Открытый бокс
            </a>
            <a href="#visit" className="hover:text-[#1B1D20] transition-colors whitespace-nowrap">
              Контакты
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="tel:+78435282424"
              className="hidden sm:inline-block text-sm font-medium tabular-nums text-[#1B1D20] hover:text-[#A95A32] transition-colors whitespace-nowrap"
            >
              +7 (843) 528-24-24
            </a>
            <a
              href={`https://t.me/BIG_CAR_BOSS?text=${inquiryText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-[4px] bg-[#1E2023] text-[#F7F7F8] text-sm font-medium hover:bg-[#A95A32] transition-colors whitespace-nowrap"
            >
              Запись в Telegram
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Architectural Light-Tunnel Panoramic Hero */}
        <section id="top" className="pt-8 pb-14 lg:pt-12 lg:pb-20">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-10 space-y-8 lg:space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <motion.div
                initial={{ opacity: 0.9, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 space-y-4"
              >
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A95A32]">
                  Детейлинг-ателье в Казани · 537 видов работ
                </p>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-[-0.025em] font-semibold text-[#1B1D20]">
                  Защита кузова и реставрация автомобилей VIP-уровня
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0.9, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="text-sm sm:text-base leading-relaxed text-[#5B6068]">
                  Открытый бокс Open Space с мастерами с опытом от 5 лет. Работаем
                  строго по времени записи, выдаем именной сертификат гарантии на
                  срок от 2 до 10 лет.
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#packages"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#A95A32] text-white text-sm font-medium hover:bg-[#8F4824] transition-colors"
                  >
                    Подобрать защиту
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://wa.me/79915105313"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-[4px] border border-[#B8BCC4] bg-[#F7F7F8] text-sm font-medium text-[#1B1D20] hover:border-[#1E2023] transition-colors"
                  >
                    Написать в WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0.92, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[6px] border border-[#D4D6DA] bg-[#DFDFE2] aspect-[16/9] sm:aspect-[21/9] group"
            >
              <Image
                src={asset("/images/hero-atelier.webp")}
                alt="Светлый бокс детейлинг-студии BIG BOSS в Казани"
                width={1376}
                height={768}
                priority
                sizes="(max-width: 1400px) 100vw, 1380px"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
              />
            </motion.div>
          </div>
        </section>

        {/* Precision Studio Pillars */}
        <section id="craft" className="bg-[#F7F7F8] border-y border-[#D4D6DA] py-14 lg:py-20">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="space-y-3">
              <Layers className="w-5 h-5 text-[#A95A32]" />
              <h2 className="font-display text-lg font-medium text-[#1B1D20]">
                Формат Open Space
              </h2>
              <p className="text-sm leading-relaxed text-[#5B6068]">
                Светлая открытая рабочая зона позволяет видеть каждый этап подготовки
                кузова, раскроя пленки и нанесения составов без закрытых гаражей.
              </p>
            </div>

            <div className="space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#2A4452]" />
              <h2 className="font-display text-lg font-medium text-[#1B1D20]">
                Сертификат на 2 - 10 лет
              </h2>
              <p className="text-sm leading-relaxed text-[#5B6068]">
                Фиксируем использованные материалы, пробег и толщину покрытия в
                именном гарантийном документе студии с дальнейшим обслуживанием.
              </p>
            </div>

            <div className="space-y-3">
              <Sparkles className="w-5 h-5 text-[#A95A32]" />
              <h2 className="font-display text-lg font-medium text-[#1B1D20]">
                Лаунж и запись по времени
              </h2>
              <p className="text-sm leading-relaxed text-[#5B6068]">
                Пока мастера работают в боксе, для владельцев открыты спокойная
                зона ожидания и детское пространство. Принимаем с 10:00 до 23:00.
              </p>
            </div>
          </div>
        </section>

        {/* Smoked Titanium Detailing Configurator */}
        <section id="packages" className="bg-[#1E2023] text-[#F7F7F8] py-20 lg:py-28">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-10 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#32363C] pb-8">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#D8855A]">
                  Конфигуратор работ
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold leading-[1.12] text-white">
                  Соберите защиту под тип вашего автомобиля
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Выбор типа кузова"
                className="flex flex-wrap gap-2 bg-[#16181A] p-1.5 rounded-[4px] border border-[#32363C]"
              >
                {BODY_CLASSES.map((body) => {
                  const isActive = body.id === bodyId;
                  return (
                    <button
                      key={body.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setBodyId(body.id)}
                      className={`px-4 py-2 rounded-[3px] text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "bg-[#A95A32] text-white"
                          : "text-[#A7ACB5] hover:text-white"
                      }`}
                    >
                      {body.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Selector Column + Studio Detail Macro */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2.5">
                  {PACKAGES.map((pkg) => {
                    const isSel = pkg.id === active.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedId(pkg.id)}
                        className={`w-full text-left p-5 rounded-[5px] border transition-colors cursor-pointer ${
                          isSel
                            ? "bg-[#26292E] border-[#A95A32] text-white"
                            : "bg-[#181A1C] border-[#2E3238] text-[#B8BDC5] hover:border-[#495059]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-display text-base sm:text-lg font-medium">
                            {pkg.name}
                          </span>
                          <span className="text-xs text-[#D8855A] whitespace-nowrap">
                            {pkg.warranty}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#9CA2AC] mt-1.5 leading-relaxed">
                          {pkg.coverage}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="overflow-hidden rounded-[5px] border border-[#2E3238] aspect-[16/9] bg-[#16181A]">
                  <Image
                    src={asset("/images/craft-macro.webp")}
                    alt="Гидрофобный эффект керамического покрытия на титановом кузове"
                    width={1376}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Specification Output Panel */}
              <div className="lg:col-span-7 bg-[#25282D] border border-[#353940] rounded-[6px] p-7 sm:p-10 space-y-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#353940] pb-6">
                  <div className="space-y-1.5">
                    <span className="text-xs font-medium text-[#D8855A] uppercase tracking-[0.14em] block">
                      {activeBody.label} · {active.warranty}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {active.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-[#E2E4E8] bg-[#1B1D21] border border-[#353940] px-4 py-2.5 rounded-[4px]">
                    <Clock className="w-4 h-4 text-[#D8855A]" />
                    <span className="tabular-nums">{durationText}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#1E2024] border border-[#30343B] p-5 rounded-[4px]">
                  <div>
                    <span className="text-xs text-[#9CA2AC] block">Материал и технология</span>
                    <p className="text-sm font-medium text-white mt-1">{active.material}</p>
                  </div>
                  <div>
                    <span className="text-xs text-[#9CA2AC] block">Зона покрытия</span>
                    <p className="text-sm text-[#D3D7DE] mt-1">{active.coverage}</p>
                  </div>
                </div>

                <ul className="space-y-3.5 text-sm text-[#E5E7EB]">
                  {active.details.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#D8855A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#353940] space-y-4">
                  <label htmlFor="car-model-input" className="block text-sm text-[#C7CCD4]">
                    Укажите марку и модель для точного расчета сметы на Аделя Кутуя, 106Б
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3.5">
                    <input
                      id="car-model-input"
                      type="text"
                      placeholder="Например: Porsche Cayenne, BMW X5 G05, Zeekr 001"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="flex-1 bg-[#17191C] border border-[#3E434C] rounded-[4px] px-4 py-3.5 text-sm text-white placeholder:text-[#787F8A] focus:outline-none focus:border-[#A95A32]"
                    />
                    <a
                      href={`https://t.me/BIG_CAR_BOSS?text=${inquiryText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[4px] bg-[#A95A32] text-white text-sm font-medium hover:bg-[#8F4824] transition-colors whitespace-nowrap"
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
      </main>

      <footer id="visit" className="mt-auto bg-[#EBECEE] border-t border-[#D4D6DA] py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <span className="font-display text-xl font-semibold tracking-[0.04em] block text-[#1B1D20]">
              BIG BOSS Detailing
            </span>
            <p className="text-sm text-[#5B6068] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#A95A32] shrink-0 mt-0.5" />
              <span>г. Казань, ул. Аделя Кутуя, 106Б (Ежедневно: 10:00 - 23:00)</span>
            </p>
            <p className="text-sm text-[#5B6068] flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#2A4452] shrink-0" />
              <span>Опыт мастеров от 5 лет, сертифицированные пленки PPF и 9H</span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B6068] mb-3">
              Контакты студии
            </p>
            <a
              href="tel:+78435282424"
              className="flex items-center gap-2 text-[#1B1D20] font-medium hover:text-[#A95A32] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#A95A32]" />
              +7 (843) 528-24-24
            </a>
            <a
              href="tel:+79673701818"
              className="flex items-center gap-2 text-[#454A52] hover:text-[#A95A32] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#5B6068]" />
              +7 (967) 370-18-18
            </a>
            <a
              href="mailto:info@bigboss-detailing.ru"
              className="flex items-center gap-2 text-[#454A52] hover:text-[#A95A32]"
            >
              <Mail className="w-4 h-4 text-[#5B6068]" />
              info@bigboss-detailing.ru
            </a>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B6068]">
              Быстрая запись в мессенджере
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://t.me/BIG_CAR_BOSS?text=${inquiryText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#1E2023] text-white text-sm font-medium hover:bg-[#A95A32] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Telegram
              </a>
              <a
                href="https://wa.me/79915105313"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-[#B8BCC4] bg-[#F7F7F8] text-[#1B1D20] text-sm font-medium hover:border-[#1E2023] transition-colors"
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
