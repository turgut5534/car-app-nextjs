"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const t = useTranslations("register");
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#f8fbff] flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-6xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <section className="hidden lg:block">
          <h1 className="text-6xl font-bold leading-tight text-slate-950">
            {t("heroTitle")}{" "}
            <span className="text-blue-600">{t("heroHighlight")}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            {t("heroDescription")}
          </p>

          <div className="mt-12 flex h-64 w-[420px] items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-400 to-blue-700 shadow-2xl">
            <div className="text-9xl text-white">🚙</div>
          </div>
        </section>

        <section className="w-full max-w-md mx-auto">
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="mb-8 text-sm font-medium text-blue-600"
          >
            ← {t("backToLogin")}
          </button>

          <div className="mb-10">
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-slate-950">
              {t("title")}
            </h2>

            <p className="mt-4 leading-6 text-slate-500">
              {t("description")}
            </p>
          </div>

          <form className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {t("name")}
              </label>
              <input
                type="text"
                placeholder={t("namePlaceholder")}
                className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {t("email")}
              </label>
              <input
                type="email"
                placeholder={t("emailPlaceholder")}
                className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {t("password")}
              </label>
              <input
                type="password"
                placeholder={t("passwordPlaceholder")}
                className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {t("confirmPassword")}
              </label>
              <input
                type="password"
                placeholder={t("passwordPlaceholder")}
                className="h-14 w-full rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              className="h-14 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              {t("registerButton")}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            {t("hasAccount")}{" "}
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="font-semibold text-blue-600"
            >
              {t("login")}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}