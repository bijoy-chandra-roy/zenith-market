import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import About from "@/components/home/About";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import FAQ from "@/components/home/FAQ";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-16">
      <Hero />
      <Features />
      <About />
      <Stats />
      <Testimonials />
      <Newsletter />
      <FAQ />
    </div>
  );
}