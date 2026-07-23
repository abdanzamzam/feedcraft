import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Showcase from '@/components/Showcase';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import { getConfig } from '@/lib/config';

export default function Home() {
  const config = getConfig();

  return (
    <>
      <Hero config={config} />
      <Features />
      <HowItWorks />
      <Showcase />
      <Pricing config={config} />
      <Faq />
    </>
  );
}
