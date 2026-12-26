import type { Metadata } from "next";
import { CookieConsent } from "@reactedge/cookie-consent";
import { siteUrl } from "./site";
import "@/styles/globals.css";
import "@reactedge/cookie-consent/styles.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <CookieConsent
          gtmId={process.env.NEXT_PUBLIC_GTM_ID}
          storageKey={process.env.NEXT_PUBLIC_GTM_COOKIE?.trim() || "analytics-consent"}
          privacyPolicyUrl={process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL?.trim() || "/privacy#cookies"}
        />
      </body>
    </html>
  );
}
