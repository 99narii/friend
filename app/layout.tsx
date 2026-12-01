import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { generateMetadata as generateSiteMetadata } from "@/src/constants/site";
import { JsonLdSchemas } from "@/components/JsonLdSchemas";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO/AEO/GEO 최적화된 메타데이터
export const metadata: Metadata = {
  metadataBase: new URL('https://friend-system.netlify.app'),
  ...generateSiteMetadata(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* JSON-LD 구조화 데이터 */}
        <JsonLdSchemas />

        {/* Danggeun Market Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
  (function (w, d) {
    if (w.karrotPixel) return;
    var k = { stub: true, queue: [] };
    k.init = function () { k.queue.push(['init', arguments, Date.now()]); };
    k.track = function () { k.queue.push(['track', arguments, Date.now()]); };
    w.karrotPixel = k;
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://karrot-pixel.business.daangn.com/karrot-pixel.js';
    var f = d.getElementsByTagName('script')[0];
    f && f.parentNode ? f.parentNode.insertBefore(s, f) : d.head.appendChild(s);
  })(window, document);
  window.karrotPixel.init('1796032557726862001');
  window.karrotPixel.track('ViewPage');
`,
          }}
        />
        {/* End Danggeun Market Code */}
      </head>
      <body className="min-h-full flex flex-col">
        {children}

        {/* BORAWARE 방문자 로그 분석 */}
        <Script id="boraware-config" strategy="afterInteractive">
          {`var protect_id = 'k424';`}
        </Script>
        <Script
          src="//script.boraware.kr/protect_script_v2.js"
          strategy="afterInteractive"
        />
        <noscript>
          <img
            src="//script.boraware.kr/protect_nbora.php?protect_id=k424"
            style={{ display: 'none', width: 0, height: 0 }}
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
