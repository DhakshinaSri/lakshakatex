import HeroSection from "@/components/home-components/HeroSection";
import OurStory from "@/components/home-components/OurStory";
import ServiceIntro from "@/components/home-components/ServiceIntro";
import WhyChooseUsIntro from "@/components/home-components/WhyChooseUsIntro";
import CTASection from "@/components/home-components/CTASection";

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <OurStory />
      <ServiceIntro />
      <WhyChooseUsIntro />
      <CTASection />
    </div>
  );
}