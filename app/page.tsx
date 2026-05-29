import Hero from "@/components/sections/Hero";
import PremiumIntro from "@/components/sections/PremiumIntro";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import GymTour from "@/components/sections/GymTour";
import Transformations from "@/components/sections/Transformations";
import Trainers from "@/components/sections/Trainers";
import Membership from "@/components/sections/Membership";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import BMICalculator from "@/components/sections/BMICalculator";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <PremiumIntro />
      <About />
      <WhyChooseUs />
      <GymTour />
      <Transformations />
      <Trainers />
      <Membership />
      <Gallery />
      <Testimonials />
      <BMICalculator />
      <Contact />
    </>
  );
}
