import { Nav } from "@/components/ui/nav";
import { PlumbingHero } from "@/components/ui/plumbing-hero";
import { MarqueeStrip } from "@/components/ui/marquee-strip";
import { Services } from "@/components/ui/services";
import { WhyUs } from "@/components/ui/why-us";
import { Testimonials } from "@/components/ui/testimonials";
import { Faq } from "@/components/ui/faq";
import { Contact } from "@/components/ui/contact";
import { Footer } from "@/components/ui/footer";
import { StickyMobileBar } from "@/components/ui/sticky-mobile-bar";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <PlumbingHero />
        <MarqueeStrip />
        <Services />
        <WhyUs />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyMobileBar />
    </>
  );
}
