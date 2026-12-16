import { AnalyticsDebug } from "@/components/AnalyticsDebug";
import { CookieConsent } from "@/components/CookieConsent";
import { FloatingActions } from "@/components/FloatingActions";
import { SiteHeader } from "@/components/SiteHeader";
import { TopBar } from "@/components/TopBar";

type SiteLayoutProps = {
  children: React.ReactNode;
  mainClassName?: string;
};

export function SiteLayout({ children, mainClassName = "site-main" }: SiteLayoutProps) {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <TopBar />
        <SiteHeader />
      </div>
      <main className={mainClassName}>
        {children}
      </main>
      <FloatingActions />
      <CookieConsent />
      <AnalyticsDebug />
    </>
  );
}
