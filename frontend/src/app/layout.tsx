import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { GOOGLE_ADS_ID } from "@/utils/gtag";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://natyaarts.com"),
  title: {
    default: "Natya | Elevating Art Beyond Boundaries",
    template: "%s | Natya Arts",
  },
  description: "Natya is a premier institute for arts, offering professional courses in dance, music, and creative expression. Discover our gallery and career opportunities.",
  keywords: "Natya, Arts, Dance, Music, Courses, Academy, Professional Arts, Bharatanatyam, Carnatic Music, Mohiniyattam, Kuchipudi, Kathak",
  authors: [{ name: "Kalamandalam Sivaprasad" }, { name: "Kalakshetra Anjali" }],
  openGraph: {
    title: "Natya | Elevating Art Beyond Boundaries",
    description: "Natya is a premier institute for arts, offering professional courses in dance, music, and creative expression. Discover our gallery and career opportunities.",
    url: "https://natyaarts.com",
    siteName: "Natya Arts",
    images: [
      {
        url: "/img/hero.png",
        width: 1200,
        height: 630,
        alt: "Natya Arts Academy Preview",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Natya | Elevating Art Beyond Boundaries",
    description: "Natya is a premier institute for arts, offering professional courses in dance, music, and creative expression.",
    images: ["/img/hero.png"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} font-sans h-full antialiased`}
    >
      <head>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W34VTS95');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Natya Arts",
              url: "https://natyaarts.com",
              logo: "https://natyaarts.com/img/hero.png",
              foundingDate: "2020",
              founders: [
                {
                  "@type": "Person",
                  name: "Kalamandalam Sivaprasad",
                },
                {
                  "@type": "Person",
                  name: "Kalakshetra Anjali",
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "SG Arcade, KT Gopalan Rd, Kottooli",
                addressLocality: "Kozhikode",
                addressRegion: "Kerala",
                postalCode: "673016",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-75598-61455",
                contactType: "customer service",
                email: "info@natyaarts.com",
                availableLanguage: ["English", "Malayalam", "Hindi", "Tamil"],
              },
              sameAs: [
                "https://twitter.com/natyaarts",
                "https://instagram.com/natyaarts",
                "https://facebook.com/natyaarts",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col relative">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W34VTS95"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <WhatsAppButton />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script id="google-tag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
            </Script>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
