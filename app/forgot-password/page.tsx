"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const t = useTranslations("forgotPassword");
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#f8fbff] flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="mb-8 text-sm font-medium text-blue-600"
        >
          ← {t("back")}
        </button>

        <div className="mb-10 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
            <span className="text-4xl">🔒</span>
          </div>

          <h1 className="text-4xl font-bold text-slate-950">
            {t("title")}
          </h1>

          <p className="mt-4 text-slate-500 leading-6">
            {t("description")}
          </p>
        </div>

        <form className="space-y-4">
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

          <button
            type="submit"
            className="h-14 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-200"
          >
            {t("sendButton")}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="font-medium text-blue-600"
          >
            {t("backToLogin")}
          </button>
        </div>
      </div>
    </main>
  );
}