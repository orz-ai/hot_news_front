"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  FiArrowUpRight,
  FiCode,
  FiGithub,
  FiInfo,
  FiMail,
  FiShield,
} from "react-icons/fi";
import PlatformIcon from "@/components/PlatformIcon";
import { usePlatformI18n } from "@/lib/platform-i18n";

export default function AboutClient() {
  const t = useTranslations("about");
  const common = useTranslations("common");
  const { translatedPlatforms } = usePlatformI18n();

  return (
    <div className="pb-8 pt-8 sm:pt-10">
      <div className="w-full">
        <div className="min-w-0">
          <section id="mission" className="scroll-mt-28">
            <h2 className="text-2xl font-bold text-gray-950 dark:text-white sm:text-3xl">
              {t("missionTitle")}
            </h2>
            <p className="mt-5 max-w-4xl text-base leading-8 text-gray-600 dark:text-gray-300 sm:text-[17px] sm:leading-9">
              {t("mission")}
            </p>
          </section>

          <section
            id="platforms"
            className="mt-6 scroll-mt-28 pt-6"
          >
            <h2 className="text-2xl font-bold text-gray-950 dark:text-white">
              {t("platformsTitle")}
            </h2>
            <p className="mt-4 max-w-4xl text-[15px] leading-8 text-gray-600 dark:text-gray-300">
              {t("platforms")}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 xl:grid-cols-4">
              {translatedPlatforms.map((platform) => (
                <Link
                  key={platform.code}
                  href={`/platform/${platform.code}`}
                  className="group flex min-w-0 items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <PlatformIcon
                    code={platform.code}
                    icon={platform.icon}
                    name={platform.name}
                    color={platform.color}
                    size={30}
                  />
                  <span className="min-w-0 truncate text-sm font-medium text-gray-700 transition-colors group-hover:text-primary-700 dark:text-gray-200 dark:group-hover:text-primary-300">
                    {platform.name}
                  </span>
                </Link>
              ))}
            </div>

            <Link
              href="/all"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              {common("viewAll")}
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          <section
            id="api"
            className="mt-6 scroll-mt-28 pt-6"
          >
            <div className="rounded-2xl border border-primary-100 bg-primary-50/70 p-6 dark:border-primary-900/50 dark:bg-primary-950/20 md:p-8">
              <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm dark:bg-gray-800 dark:text-primary-400">
                      <FiCode className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase text-primary-600 dark:text-primary-400">
                      REST API
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-gray-950 dark:text-white">
                    {t("apiTitle")}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {t("api")}
                  </p>
                </div>

                <Link
                  href="/api-docs"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                >
                  {common("apiDocs")}
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="mt-6 scroll-mt-28 pt-6"
          >
            <h2 className="text-2xl font-bold text-gray-950 dark:text-white">
              {t("contactTitle")}
            </h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-8 text-gray-600 dark:text-gray-300">
              {t("contact")}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:deepincode@qq.com"
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-4 py-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40 dark:border-gray-700 dark:hover:border-primary-800 dark:hover:bg-primary-900/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  <FiMail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 break-all text-sm font-medium text-gray-700 group-hover:text-primary-700 dark:text-gray-200 dark:group-hover:text-primary-300">
                  {t("email")}
                </span>
              </a>

              <a
                href="https://github.com/orz-ai/hot_news"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-4 py-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40 dark:border-gray-700 dark:hover:border-primary-800 dark:hover:bg-primary-900/10"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  <FiGithub className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium leading-6 text-gray-700 group-hover:text-primary-700 dark:text-gray-200 dark:group-hover:text-primary-300">
                  {t("github")}
                </span>
              </a>
            </div>
          </section>

          <div className="mt-6 space-y-6 rounded-2xl bg-gray-50/80 p-6 dark:bg-gray-800/40 md:p-8">
            <section
              id="privacy"
              className="scroll-mt-28 grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <div className="flex items-center gap-2.5">
                <FiShield className="h-4 w-4 shrink-0 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                <h2 className="text-base font-bold text-gray-950 dark:text-white">
                  {t("privacyTitle")}
                </h2>
              </div>
              <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                {t("privacy")}
              </p>
            </section>

            <section
              id="disclaimer"
              className="scroll-mt-28 grid gap-4 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <div className="flex items-center gap-2.5">
                <FiInfo className="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400" aria-hidden="true" />
                <h2 className="text-base font-bold text-gray-950 dark:text-white">
                  {t("disclaimerTitle")}
                </h2>
              </div>
              <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                {t("disclaimer")}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
