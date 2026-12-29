import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EnquiryProvider } from "@/components/Enquiry";
import { SCHOOL, SITE_URL } from "@/lib/school";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NIMT Beacon School, Ghaziabad | CBSE day and boarding school",
    template: "%s | NIMT Beacon School, Ghaziabad",
  },
  description:
    "CBSE school in Avantika, Ghaziabad, from Pre-Nursery to Class 12. Day school, day boarding and boarding. Admissions open for 2027-28.",
  openGraph: {
    siteName: SCHOOL.name,
    locale: "en_IN",
    type: "website",
    images: ["/photos/playground.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#0041f5" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SCHOOL.name,
  url: SITE_URL,
  telephone: SCHOOL.phone,
  email: SCHOOL.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avantika Extension Road, Ansal Avantika Colony, Shastri Nagar",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201002",
    addressCountry: "IN",
  },
  sameAs: [SCHOOL.facebook, SCHOOL.instagram, SCHOOL.youtube],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-M43GBQREB3"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-M43GBQREB3');
            `,
          }}
        />

        {/* Preconnect to third-party origins used on first paint */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />

        {/* 1. Google Tag Manager — loaded LAZILY (on first interaction or after a short idle fallback) */}
        <Script
          id="gtm-lazy-loader"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                var loaded=false;
                var events=['scroll','mousemove','touchstart','click','keydown'];
                function loadGTM(){
                  if(loaded)return; loaded=true;
                  events.forEach(function(e){w.removeEventListener(e,loadGTM);});
                  w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                  var f=d.getElementsByTagName(s)[0],
                      j=d.createElement(s),
                      dl=l!='dataLayer'?'&l='+l:'';
                  j.async=true;
                  j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                  f.parentNode.insertBefore(j,f);
                }
                events.forEach(function(e){w.addEventListener(e,loadGTM,{passive:true,once:true});});
                // Fallback so analytics still fires for users who never interact.
                w.setTimeout(loadGTM,4000);
              })(window,document,'script','dataLayer','GTM-M9J8RJ7V');
            `,
          }}
        />
      </head>
      
      <body className="flex min-h-screen flex-col font-sans antialiased" suppressHydrationWarning>
        {/* 2. Google Tag Manager (noscript) - Placed immediately after the opening <body> tag */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M9J8RJ7V"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main"
          className="sr-only z-50 bg-sun p-4 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to the page
        </a>
        <EnquiryProvider>
          <Header />
          <main id="main" className="grow">
            {children}
          </main>
          <Footer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
