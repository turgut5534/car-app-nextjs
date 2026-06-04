"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

const slideIcons = ["🚙", "⛽", "📊"];

export default function Home() {
  const router = useRouter();
  const t = useTranslations("onboarding");
  const [currentSlide, setCurrentSlide] = useState(0);

  const isLastSlide = currentSlide === slideIcons.length - 1;
  const slideKey = `slides.${currentSlide}`;

  function handleNext() {
    if (isLastSlide) {
      router.push("/login");
      return;
    }

    setCurrentSlide((prev) => prev + 1);
  }

  return (
    <main className="min-h-screen bg-[#f8fbff]">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <header className="mb-10 flex items-center justify-between text-sm lg:col-span-2">
          <span className="font-semibold text-slate-950" />

          <button
            type="button"
            onClick={() => router.push("/login")}
            className="font-medium text-blue-600"
          >
            {t("skip")}
          </button>
        </header>

        <section>
          <h1 className="text-[32px] font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {t(`${slideKey}.titleStart`)}{" "}
            <span className="text-blue-600">
              {t(`${slideKey}.titleHighlight`)}
            </span>{" "}
            {t(`${slideKey}.titleEnd`)}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            {t(`${slideKey}.description`)}
          </p>

          <div className="mt-10 hidden lg:block">
            <div className="mb-8 flex gap-2">
              {slideIcons.map((_, index) => (
                <span
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index
                      ? "w-8 bg-blue-600"
                      : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="h-14 w-56 rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              {isLastSlide ? t("start") : t("next")}
            </button>
          </div>
        </section>

        <section className="relative flex min-h-[430px] items-center justify-center sm:min-h-[520px]">
          <div className="absolute left-2 top-20 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:left-10">
            <div className="text-xs text-slate-500">{t("cards.maintenance")}</div>
            <div className="font-bold text-slate-900">2.450 TL</div>
          </div>

          <div className="absolute right-4 top-10 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:right-20">
            <div className="text-xs text-slate-500">{t("cards.fuel")}</div>
            <div className="font-bold text-slate-900">1.280 TL</div>
          </div>

          <div className="absolute bottom-20 right-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:right-10">
            <div className="text-xs text-slate-500">{t("cards.insurance")}</div>
            <div className="font-bold text-slate-900">3.750 TL</div>
          </div>

          <div className="flex h-44 w-72 items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-400 to-blue-700 shadow-2xl sm:h-64 sm:w-[420px]">
            <div className="text-7xl text-white sm:text-9xl">
              {slideIcons[currentSlide]}
            </div>
          </div>
        </section>

        <footer className="mt-auto lg:hidden">
          <div className="mb-8 flex justify-center gap-2">
            {slideIcons.map((_, index) => (
              <span
                key={index}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === index
                    ? "w-8 bg-blue-600"
                    : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="h-14 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-200"
          >
            {isLastSlide ? t("start") : t("next")}
          </button>
        </footer>
      </div>
    </main>
  );
}