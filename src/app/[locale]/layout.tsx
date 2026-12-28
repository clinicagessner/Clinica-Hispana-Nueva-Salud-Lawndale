import type { Metadata } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { ScrollAnimations } from "@/components/animations/scroll-animations";
import { MetaPixelSPATracker } from "@/components/tracking/meta-pixel";
import { GoogleTags } from "@/components/tracking/google-tags";
import Script from "next/script";
import { SITE_CONFIG, GOOGLE_REVIEWS_DATA } from "@/lib/constants";
import { getGooglePlaceData } from "@/lib/google-places";
import "../globals.css";
import { ConversionEvents } from "@/components/tracking/conversion-events";

// Sora (display/titulares) + Inter (cuerpo) — pareja moderna del rediseño Nueva Salud Lawndale.
// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar.
const sora = localFont({
  src: "../../fonts/sora-latin-variable.woff2",
  weight: "500 800",
  style: "normal",
  variable: "--font-sora",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Sora Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const inter = localFont({
  src: "../../fonts/inter-latin-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Inter Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  const placeData = await getGooglePlaceData();
  const rating = (placeData?.rating ?? GOOGLE_REVIEWS_DATA.averageRating).toFixed(1);
  const count = placeData?.totalReviews ?? GOOGLE_REVIEWS_DATA.totalReviews;
  const ogDescription = t("ogDescription", { rating, count });

  return {
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    keywords:
      locale === "en"
        ? [
            "Hispanic clinic Houston",
            "Hispanic clinic near me",
            "Clinica Hispana Nueva Salud Lawndale",
            "medical center Houston",
            "Latino clinic Houston",
            "primary care doctor Houston",
            "Spanish speaking doctor Houston",
            "family medicine Houston",
            "immigration exam Houston",
            "clinical laboratory Houston",
            "Lawndale St Houston clinic",
          ]
        : [
            "clínica hispana Houston",
            "clínica hispana cerca de mí",
            "Clínica Hispana Nueva Salud Lawndale",
            "centro médico Houston",
            "centro médico cerca de mí",
            "clínica latina Houston",
            "médico primario Houston",
            "médico español Houston",
            "doctor hispano Houston",
            "clínica médica Houston TX",
            "medicina familiar Houston",
            "examen inmigración Houston",
            "laboratorio clínico Houston",
          ],
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    metadataBase: new URL(SITE_CONFIG.baseUrl),
    alternates: {
      canonical: locale === "en" ? "/en" : "/",
      languages: {
        es: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_MX",
      url: SITE_CONFIG.baseUrl,
      siteName: SITE_CONFIG.name,
      title: t("title"),
      description: ogDescription,
      images: [
        {
          url: `${SITE_CONFIG.baseUrl}/images/og.webp`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} - Clínica médica hispana en Houston TX`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: ogDescription,
      images: [`${SITE_CONFIG.baseUrl}/images/og.webp`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Rutas con punto (/.env, /foo.php) saltan el middleware y caen aquí con un
  // locale inválido; sin esta validación responderían 200 con la home (soft-404).
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "accessibility" }),
  ]);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca html.js antes del primer pintado: las animaciones de scroll
            solo ocultan contenido cuando hay JS (ver .animate-on-scroll). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0180f9" />
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="preconnect" href="https://cdn.callrail.com" />
      </head>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <MetaPixelSPATracker />
        <NextIntlClientProvider messages={messages}>
          <TooltipProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
            >
              {t("skipToContent")}
            </a>
            {children}
            <ScrollToTop />
            <ScrollAnimations />
          </TooltipProvider>
        </NextIntlClientProvider>
        <ConversionEvents />
      </body>
      {/* GA4, Ads y Meta Pixel: con la primera interacción (google-tags.tsx) */}
      <GoogleTags />
      {/* CallRail swap script (DNI). Activo en producción vía env; lazyOnload
          para que no se precargue por delante del hero. */}
      {process.env.NEXT_PUBLIC_CALLRAIL_SWAP_URL && (
        <Script
          src={process.env.NEXT_PUBLIC_CALLRAIL_SWAP_URL}
          strategy="lazyOnload"
        />
      )}
    </html>
  );
}
