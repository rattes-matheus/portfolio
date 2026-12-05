import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { PageLayout } from "@/components/layout/page-layout";
import { LanguageProvider } from "@/components/providers/language-provider";
import { defaultLocale, languageStorageKey } from "@/i18n/locale";
import { ptBR } from "@/i18n/pt-BR";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
});

export const metadata: Metadata = ptBR.metadata;

// Apply the saved language before the static Portuguese HTML can be painted.
const languageScript = `try {
  if (localStorage.getItem(${JSON.stringify(languageStorageKey)}) === "en") {
    const root = document.documentElement;
    root.lang = "en";
    root.dataset.languagePending = "";
  }
} catch {}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
      </head>
      <body className="paper-texture font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <PageLayout header={<Header />}>{children}</PageLayout>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
