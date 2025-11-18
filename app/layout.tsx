import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import I18nProvider from "@/components/providers/I18nProvider";

export const metadata: Metadata = {
  title: "Bahujan Kranti Party | मार्क्सवाद-अंबेडकरवाद",
  description: "Bahujan Kranti Party - Marxwaad-Ambedkarwaad: A grassroots political movement for social justice and economic equality in India",
  keywords: ["Bahujan Kranti Party", "BKP", "Marxwaad", "Ambedkarwaad", "Social Justice", "Political Party"],
  authors: [{ name: "Bahujan Kranti Party" }],
  openGraph: {
    title: "Bahujan Kranti Party",
    description: "A grassroots political movement for social justice",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </head>
      <body className="bg-white text-gray-900">
        <I18nProvider lng="en">
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
