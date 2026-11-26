import "./globals.css";
import { AnimatedLayout } from "@/Componentes/AnimatedLayout";
import AgendaProvider from "@/ContextosGlobales/AgendaContext";
import OverlaySinConexion from "@/Componentes/OverlaySinConexion";
import CargaGlobal from "@/Componentes/CargaGlobal";
import { Geist, Geist_Mono, Inter, Outfit, Lora, Manrope, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Tipografías del sitio público del Dr. Renzo Tais (ver .sitio-renzo en globals.css).
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.drtais.com");

export const metadata = {
  title: {
    default: "Dr. Renzo Tais | Medicina Estética Regenerativa y No Invasiva",
    template: "%s | Dr. Renzo Tais",
  },
  description:
    "Sitio oficial del Dr. Renzo Tais. Medicina estética regenerativa y no invasiva con enfoque personalizado, tecnología avanzada y resultados naturales.",
  keywords: [
    "Dr. Renzo Tais",
    "medicina estética regenerativa",
    "medicina estética",
    "tratamientos no invasivos",
    "rejuvenecimiento facial",
    "contorno corporal",
    "ultraformer",
    "scizer",
    "emsculpt neo",
    "volnewmer",
    "láser co2",
  ],
  authors: [{ name: "Dr. Renzo Tais", url: metadataBase.href }],
  publisher: "Dr. Renzo Tais",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: metadataBase.href,
  },
  // Favicon/apple-touch-icon: se resuelven solos por convención de archivo
  // (src/app/icon.png, src/app/apple-icon.png, src/app/favicon.ico).
  openGraph: {
    title: "Dr. Renzo Tais | Medicina Estética Regenerativa y No Invasiva",
    description:
      "Atención médica personalizada en medicina estética regenerativa facial y corporal.",
    url: metadataBase.href,
    siteName: "Dr. Renzo Tais",
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Renzo Tais | Medicina Estética Regenerativa",
    description:
      "Sitio oficial con información de procedimientos, evaluación y contacto.",
  },
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="es"
            className={`${geist.variable} ${geistMono.variable} ${inter.variable} ${outfit.variable} ${lora.variable} ${manrope.variable} ${cormorant.variable}`}
        >
      <head>
        {/* Etiqueta de conversión de Google Ads del sitio en producción. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18165859241"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18165859241');
          `}
        </Script>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
      </head>
        <body className="min-h-screen bg-white">
        <CargaGlobal />
        <AgendaProvider>
            <AnimatedLayout>
                {children}
            </AnimatedLayout>
        </AgendaProvider>

        {/* importante: Aviso de "sin conexión" global: vive fuera de AnimatedLayout para que
            no se remonte al navegar y pueda aparecer en cualquier ruta. */}
        <OverlaySinConexion />

        {process.env.NODE_ENV === "production" && (
            <Script
                id="registro-service-worker"
                strategy="afterInteractive"
            >
                {`
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker
                  .register('/sw.js')
                  .catch(function(error) {
                    console.error(
                      'Error al registrar el Service Worker:',
                      error
                    );
                  });
              }
            `}
            </Script>
        )}
        </body>
        </html>
    );
}
