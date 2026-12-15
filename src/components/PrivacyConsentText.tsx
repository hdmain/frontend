import { localePath, type Locale } from "@/i18n/config";

// Keep the inflected policy name in the original sentence, including both
// Ukrainian forms used in the waitlist and application notices.
const policyName: Record<Locale, RegExp> = {
  en: /(Privacy Policy)/,
  pl: /(Polityką prywatności)/,
  ru: /(Политикой конфиденциальности)/,
  uk: /(Політи(?:ці|кою) конфіденційності)/,
  fr: /(Politique de confidentialité)/,
};

type Props = { locale: Locale; text: string };

export default function PrivacyConsentText({ locale, text }: Props) {
  const [before, name, after] = text.split(policyName[locale]);
  return (
    <span>
      {before}
      {name && <a href={localePath(locale, "privacy")}>{name}</a>}
      {after}
    </span>
  );
}
