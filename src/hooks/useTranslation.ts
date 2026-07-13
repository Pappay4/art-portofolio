import { useLanguage } from "@/contexts/LanguageContext";
import { en } from "@/locales/en";
import { id } from "@/locales/id";

export function useTranslation() {
  const { language } = useLanguage();
  
  const t = language === "en" ? en : id;
  
  return { t, language };
}
