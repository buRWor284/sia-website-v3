import type { Metadata } from "next";
import { Newsreader, Archivo, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { SiteHeader, CredibilityTicker } from "@/components/bureau";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syedirfanajmal.com"),
  title: {
    default: "Syed Irfan Ajmal · Fractional CMO & Earned Media Strategist",
    template: "%s — Syed Irfan Ajmal",
  },
  description:
    "Fractional CMO, international speaker, and founder of DMR.agency. " +
    "Helping founders and marketing teams get found, get covered, and get customers " +
    "through SEO-PR, GEO, and earned media.",
  openGraph: {
    type: "website",
    siteName: "Syed Irfan Ajmal",
    title: "Syed Irfan Ajmal · Fractional CMO & Earned Media Strategist",
    description:
      "Fractional CMO, international speaker, and founder of DMR.agency — SEO-PR, GEO, and earned media.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@syedirfanajmal",
    creator: "@syedirfanajmal",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${archivo.variable} ${jetbrains.variable}`}
    >
      <body>
        <SiteHeader />
        <CredibilityTicker />
        {children}
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
      {/* Cal.com queue stub. LazyCalInline (/speaking, /fractional-cmo) and
          /strategy-call wait for window.Cal; the stub only defines the queue,
          and embed.js (~2 MB) is fetched on the first Cal(...) call. Without
          this every booking calendar on the site renders as an empty box. */}
      <Script id="cal-stub" strategy="lazyOnload">{`
        (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
      `}</Script>
      {/* Mailchimp embedded form validation — jQuery required by mc-validate.js */}
      <Script
        src="https://code.jquery.com/jquery-3.7.1.min.js"
        strategy="lazyOnload"
      />
      <Script
        src="//s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js"
        strategy="lazyOnload"
      />
      <Script id="mc-init" strategy="lazyOnload">{`
        (function($) {
          window.fnames = new Array();
          window.ftypes = new Array();
          fnames[0]='EMAIL'; ftypes[0]='email';
          fnames[1]='MMERGE1'; ftypes[1]='text';
        }(jQuery));
        var $mcj = jQuery.noConflict(true);
      `}</Script>
    </html>
  );
}
