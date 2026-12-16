import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DDIA v2 Study Guide — Architecture & Nonfunctional Requirements",
  description:
    "A bilingual, interactive study guide to Designing Data-Intensive Applications (2nd Edition) by Martin Kleppmann & Chris Riccomini. Explore Chapters 1 and 2 with bite-sized summaries, real-world analogies, interactive architecture labs, flashcards, quizzes and technical English practice.",
  keywords: [
    "Designing Data-Intensive Applications",
    "DDIA 2nd Edition",
    "Martin Kleppmann",
    "Chris Riccomini",
    "Data Systems Architecture",
    "OLTP vs OLAP",
    "Systems of Record",
    "Distributed Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('ddia-theme');
                  if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#1a73e8]/20 selection:text-[#174ea6] dark:selection:bg-[#8ab4f8]/25 dark:selection:text-[#e8eaed]">
        {children}
      </body>
    </html>
  );
}
