import { QuoteSection } from "@/components/contact/QuoteSection";
import { About } from "@/components/home/About";
import { Audiences } from "@/components/home/Audiences";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Method } from "@/components/home/Method";
import { Pricing } from "@/components/pricing/Pricing";

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <Pricing />
      <Method />
      <About />
      <Faq />
      <QuoteSection />
    </>
  );
}
