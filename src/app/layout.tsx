import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Merriweather_Sans,
  Nanum_Pen_Script,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { profileConfig } from "@/data/profile";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AtmosphereProvider } from "@/components/providers/AtmosphereProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { FloatingNavbar } from "@/components/navigation/FloatingNavbar";
import { EditorialFooter } from "@/components/layout/EditorialFooter";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { InitialLoader } from "@/components/animations/InitialLoader";
import { PageTransition } from "@/components/animations/PageTransition";
import { InteractivePageAtmosphere } from "@/components/animations/InteractivePageAtmosphere";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const merriweatherSans = Merriweather_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-merriweather-sans",
  display: "swap",
});

const nanumPen = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-nanum-pen",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileConfig.name} — ${profileConfig.title}`,
    template: `%s | ${profileConfig.name}`,
  },
  description: profileConfig.heroSupportingText,
  keywords: [
    "Amrut Achari",
    "Frontend Developer",
    "Creative Technologist",
    "BCA Student",
    "Karnataka India",
    "Next.js Portfolio",
    "React",
    "TypeScript",
    "UI/UX Design",
    "AI Web Applications",
  ],
  authors: [{ name: profileConfig.name }],
  creator: profileConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${profileConfig.name} Portfolio`,
    title: `${profileConfig.name} — ${profileConfig.title}`,
    description: profileConfig.heroSupportingText,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileConfig.name} — ${profileConfig.title}`,
    description: profileConfig.heroSupportingText,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#151515" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var key = 'amrut-portfolio-theme';
    var saved = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileConfig.name,
    jobTitle: profileConfig.title,
    description: profileConfig.heroSupportingText,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: profileConfig.education,
    },
    knowsAbout: profileConfig.interests,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${merriweatherSans.variable} ${nanumPen.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>
          <AtmosphereProvider>
            <SmoothScrollProvider>
              <InitialLoader />
              <ScrollProgress />
              <CustomCursor />
              <InteractivePageAtmosphere />
              <FloatingNavbar />
              <PageTransition>{children}</PageTransition>
              <EditorialFooter />
            </SmoothScrollProvider>
          </AtmosphereProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
