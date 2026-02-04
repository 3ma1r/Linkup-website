import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import SmartMatching from "@/components/SmartMatching";
import Testimonials from "@/components/Testimonials";
import UseCases from "@/components/UseCases";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0f14]">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <UseCases />
        <SmartMatching />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
