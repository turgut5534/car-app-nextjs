"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const t = useTranslations("login");
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#f8fbff] flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-md">
        <section className="mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 leading-tight">
            {t("title")}
          </h1>

          <p className="mt-4 text-slate-500 leading-6">
            {t("description")}
          </p>
        </section>

        <form className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-700">
              {t("email")}
            </label>
            <input
              type="email"
              placeholder={t("emailPlaceholder")}
              className="w-full h-14 rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-slate-700">
              {t("password")}
            </label>
            <input
              type="password"
              placeholder={t("passwordPlaceholder")}
              className="w-full h-14 rounded-xl border border-slate-200 bg-white px-4 outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-medium text-blue-600">
              {t("forgotPassword")}
            </button>
          </div>

          <button
            type="submit"
            className="w-full h-14 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-200"
          >
            {t("loginButton")}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          {t("noAccount")}{" "}
          <button className="font-semibold text-blue-600"
          onClick={() => router.push("/register")}>
            {t("register")}
          </button>
        </div>
      </div>
    </main>
  );
}