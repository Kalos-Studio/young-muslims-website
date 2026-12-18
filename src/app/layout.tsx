import type { Metadata } from "next";
import { Boldonse, Figtree } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { isSiteIndexable, SITE_ORIGIN } from "@/lib/seo";

import { FooterSlot } from "@/components/site/footer-slot";
import { FooterPageStage } from "@/components/site/footer-page-stage";
import { EntryAnimation } from "@/components/site/entry-animation";
import { EntryScreen } from "@/components/site/entry-screen";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SiteNavigation } from "@/components/site/site-navigation";
import { SmoothScrollProvider } from "@/components/site/smooth-scroll-provider";
import { PageTransition } from "@/components/site/page-transition";
// WIREFRAME: the import below is prototype scaffolding. See WIREFRAME.md.
import { AnnotationToolbar } from "@/components/wireframe/annotation-toolbar";

// Nizam's organization embed queues calls while the async checkout SDK loads.
const nizamEmbed = `(function(w,d,s,n,k,e,t){ if(w[n]) return;
  var q=function(a){ return function(){ Q.l.push([a,arguments]); return Q } };
  var Q=function(){ Q.l.push([null,arguments]); return Q };
  Q.l=[]; Q.v=1; Q.k=k; Q.s=Date.now(); Q.h=w.location.href;
  var m='openCheckout,closeCheckout,openCart,closeCart,addToCart,on,once,off,refresh,track,set,call'.split(','); for(var i=0;i<m.length;i++) Q[m[i]]=q(m[i]);
  Q.ready=function(){ return new Promise(function(f){ Q.l.push(['ready',[f]]) }) };
  w[n]=Q;
  try{ Q.p=fetch(e+'/content/'+k+'/embed',{credentials:'omit'})
        .then(function(r){ return r.json() })
        .catch(function(){ return null }) }catch(_){}
  t=d.createElement(s); t.async=1; t.src=e+'/embed/v1.js';
  d.getElementsByTagName(s)[0].parentNode.insertBefore(t,d.getElementsByTagName(s)[0]);
})(window,document,'script','Nizam','org_z86k5w0h','https://cdn.nizam.co');`;

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const boldonse = Boldonse({
  variable: "--font-boldonse",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  fallback: ["Arial Black", "Arial", "sans-serif"],
  // Next does not publish metric overrides for Boldonse. An explicit fallback
  // stack avoids a noisy build warning while the real font remains self-hosted.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  // `template` keeps the site name out of every page's own title, so the
  // separator is defined once here rather than retyped in seven files.
  title: {
    default: "Young Muslims",
    template: "%s | Young Muslims",
  },
  description: "Young Muslims' official website.",
  robots: { index: isSiteIndexable, follow: isSiteIndexable },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${boldonse.variable} h-full antialiased`}
    >
      <head>
        <Script id="nizam-embed" strategy="beforeInteractive">
          {nizamEmbed}
        </Script>
      </head>
      <body className="flex min-h-full flex-col">
        <SmoothScrollProvider>
          <EntryAnimation screen={<EntryScreen />}>
            <FooterPageStage
              header={
                <SiteHeader>
                  <SiteNavigation />
                </SiteHeader>
              }
            >
              <div data-page-shell className="flex-1">
                {children}
              </div>
              <FooterSlot>
                <SiteFooter />
              </FooterSlot>
            </FooterPageStage>
          </EntryAnimation>
        </SmoothScrollProvider>
        <PageTransition />
        {/* WIREFRAME: this comes out with the wireframe; the header and footer
            above it stay. */}
        <AnnotationToolbar />
      </body>
    </html>
  );
}
