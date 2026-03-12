import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ماذا قرأت السويس | Mathataqra Suez",
  description: "منصة ثقافية مجتمعية متكاملة تجمع بين إدارة فريق التطوير من الداخل وتقديم تجربة مجتمعية غنية للزوار الخارجيين",
  keywords: ["قراءة", "ثقافة", "مجتمع", "السويس", "كتب", "فعاليات", "ألعاب ثقافية"],
  authors: [{ name: "فريق ماذا قرأت السويس" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ماذا قرأت السويس | Mathataqra Suez",
    description: "منصة ثقافية مجتمعية متكاملة",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ماذا قرأت السويس | Mathataqra Suez",
    description: "منصة ثقافية مجتمعية متكاملة",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoNaskhArabic.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
