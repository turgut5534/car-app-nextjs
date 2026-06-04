import { getRequestConfig } from "next-intl/server";
import { headers } from "next/headers";

export default getRequestConfig(async () => {
  const acceptLanguage = (await headers()).get("accept-language") ?? "";

  //  console.log("ACCEPT LANGUAGE:", acceptLanguage);

  const locale = acceptLanguage.toLowerCase().startsWith("tr")
    ? "tr"
    : "en";

    console.log(locale)

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});