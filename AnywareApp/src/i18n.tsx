import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpApi from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";


interface I18nOptions {
  supportedLngs: string[];
  fallbackLng: string;
  debug: boolean;
  detection: {
    order: string[];
    caches: string[];
  };
  backend: {
    loadPath: string;
  };
}

// تهيئة i18n
i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init<I18nOptions>({
    supportedLngs: ["en", "ar"],
    fallbackLng: "en",
    debug: false,
    detection: {
      order: ["querystring", "cookie", "localStorage", "navigator", "htmlTag"],
      caches: ["localStorage", "cookie"],
    },
    backend: {
      loadPath: "/locales/{{lng}}/translation.json",
    },
  })
  .then(() => {
    // نضبط اتجاه الصفحة أول ما تتغير اللغة
    document.dir = i18n.language === "ar" ? "rtl" : "ltr";
  })
  .catch((err) => {
    console.error("Error initializing i18n:", err);
  });

export default i18n;
