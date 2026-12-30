import type { Metadata } from 'next';
import Script from 'next/script';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import AnalyticsLoader from '@/components/AnalyticsLoader';
import { GA4_CONFIG } from '@/lib/analytics/config';
import WizardLoader from '@/components/store/WizardLoader';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import GtmLoader from '@/components/GtmLoader';

// Two faces only: Source Serif 4 for editorial headlines, Source Sans 3 for UI and body.
const display = Source_Serif_4({ subsets: ['latin'], weight: ['600'], variable: '--font-display-face', display: 'swap', preload: true });
const sans = Source_Sans_3({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-body-face', display: 'swap', preload: true });

export const metadata: Metadata = {
  metadataBase: new URL('https://uswaterpros.com'),
  title: 'US Water Pros | Water Filtration & Treatment Experts in Tacoma, WA',
  description: 'See your instant price for a whole-home water system installed by a licensed local plumber. Pierce County, WA.',
  openGraph: { siteName: 'US Water Pros', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

const PH = process.env.NEXT_PUBLIC_POSTHOG_KEY;
// GTM loads in production only (so local dev never pollutes GA4). Set NEXT_PUBLIC_ENABLE_GTM=1 to test it locally.
const GTM = process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_ENABLE_GTM === '1' ? GA4_CONFIG.gtmContainerId : '';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        {GTM && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>}
        {GTM && <GtmLoader id={GTM} />}
        <a href="#main" className="skip-link">Skip to main content</a>
        <AnalyticsLoader />
        <Header />
        {children}
        <Footer />
        <WizardLoader />
        {PH && (
          <Script id="ph" strategy="lazyOnload">{`!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init('${PH}',{api_host:'https://us.i.posthog.com'})`}</Script>
        )}
      </body>
    </html>
  );
}
