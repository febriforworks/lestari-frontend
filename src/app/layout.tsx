import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import WhatsAppFloat from "@/components/ui/whatsapp-float";

export const metadata: Metadata = {
  title: {
    default: "Lestari Farm — Farmhaus Ternak Lestari",
    template: "%s | Lestari Farm",
  },
  description:
    "Peternakan domba & kambing modern di Desa Somokaton, Ngluwar, Magelang. Mengangkat potensi lokal desa dan bersinergi bersama masyarakat. Menyediakan domba, kambing, bibit unggul, dan paket qurban berkualitas.",
  keywords: [
    "peternakan domba",
    "peternakan kambing",
    "lestari farm",
    "farmhaus ternak lestari",
    "jual domba magelang",
    "jual kambing magelang",
    "domba qurban",
    "kambing qurban",
    "bibit domba",
    "bibit kambing",
    "peternakan modern",
    "ngluwar magelang",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Lestari Farm",
    title: "Lestari Farm — Farmhaus Ternak Lestari",
    description:
      "Peternakan domba & kambing modern berbasis desa. Mengangkat potensi lokal dan bersinergi bersama masyarakat.",
  },
  icons: {
    icon: '/logo-dark.png',
    apple: '/logo-dark.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
