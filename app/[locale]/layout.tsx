import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { LanguageModal } from "@/components/LanguageModal";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { routing } from "@/i18n/routing";
import { shouldInitConsentDefaults } from "@/lib/analytics";
import { defaultSiteMetadata } from "@/lib/metadata";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import {
  Literata,
  Montserrat,
  Noto_Serif,
  Playfair_Display,
} from "next/font/google";
import { notFound } from "next/navigation";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const notoSerifGreek = Noto_Serif({
  subsets: ["greek", "cyrillic", "latin", "latin-ext"],
  variable: "--font-noto-serif-greek",
  display: "swap",
  weight: ["400", "700"],
});

const heroTitle = Literata({
  subsets: ["latin", "latin-ext", "greek", "cyrillic"],
  variable: "--font-hero-title",
  display: "swap",
});

export const metadata: Metadata = defaultSiteMetadata;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const initConsent = shouldInitConsentDefaults();

  return (
    <html
      lang={locale}
      className={`${montserrat.variable} ${playfair.variable} ${notoSerifGreek.variable} ${heroTitle.variable}`}
    >
      <head>
        {initConsent ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('consent', 'default', {
                  analytics_storage: 'denied',
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied',
                  wait_for_update: 500
                });
              `,
            }}
          />
        ) : null}
      </head>
      <body className="bg-white text-[#333] antialiased">
        <NextIntlClientProvider messages={messages}>
          <GoogleAnalytics />
          <GoogleTagManager />
          <LocalBusinessJsonLd />
          <LanguageModal />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
