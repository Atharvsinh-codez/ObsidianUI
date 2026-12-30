import { HeroSection } from "@/components/landing/herosection";
import { PlatformSponsors } from "@/components/landing/platform-sponsors";
import { ComponentLibrary } from "@/components/landing/component-library";
import { FeaturedComponents } from "@/components/landing/featured-components";
import { FinalCta } from "@/components/landing/final-cta";
import { LandingFAQ } from "@/components/landing/landing-faq";
import { OpenSourceSection } from "@/components/landing/open-source-section";
import { MobileNotification } from "@/components/landing/mobile-notification";
import { siteAnnouncement } from "@/lib/site-announcement";

const Page = () => {
    return (
        <div className="landing-typography">
            <MobileNotification />
            <main id="main-content" className="overflow-hidden noScrollbar">
                <span className="sr-only">Platform Partners - Vercel [ Hosting Sponsor ] & ServerOS [ Infra Sponsor ]</span>
                <p className="sr-only">{siteAnnouncement}</p>
                <HeroSection />

                <FeaturedComponents />

                <ComponentLibrary />

                <OpenSourceSection />

                <PlatformSponsors />

                <LandingFAQ />

                <FinalCta />
            </main>
        </div>
    );
};

export default Page;
