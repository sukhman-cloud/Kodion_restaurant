import dynamic from 'next/dynamic';
import Banner from '@/app/components/Banner';
import WhatWeDo from '@/app/components/WhatWeDo';
import StructuredData from '@/app/components/StructuredData';

// Below-the-fold sections — split into their own chunks so initial JS
// only contains the hero + above-the-fold WhatWeDo. Each chunk is fetched
// as the user scrolls (the SectionPlaceholder gives the layout enough room
// to avoid CLS while the chunk loads).
const SectionPlaceholder = ({ height = 600 }: { height?: number }) => (
  <div style={{ minHeight: height }} aria-hidden="true" />
);

const WhyChooseUs = dynamic(() => import('@/app/components/WhyChooseUs'), {
  loading: () => <SectionPlaceholder height={800} />,
});
const AgileProcess = dynamic(() => import('@/app/components/AgileProcess'), {
  loading: () => <SectionPlaceholder height={700} />,
});
const LayeredServices = dynamic(() => import('@/app/components/LayeredServices'), {
  loading: () => <SectionPlaceholder height={900} />,
});
const Process = dynamic(() => import('@/app/components/Process'), {
  loading: () => <SectionPlaceholder height={700} />,
});
const TechStack = dynamic(() => import('@/app/components/TechStack'), {
  loading: () => <SectionPlaceholder height={800} />,
});
const Testimonials = dynamic(() => import('@/app/components/Testimonials'), {
  loading: () => <SectionPlaceholder height={600} />,
});
const HomeFAQ = dynamic(() => import('@/app/components/HomeFAQ'), {
  loading: () => <SectionPlaceholder height={700} />,
});
const Contact = dynamic(() => import('@/app/components/Contact'), {
  loading: () => <SectionPlaceholder height={400} />,
});

export default function Home() {
  return (
    <main className="relative">
      <StructuredData />
      <div className="relative z-10">
        <Banner />
        <WhatWeDo />
        <WhyChooseUs />
        <AgileProcess />
        <LayeredServices />
        <Process />
        <TechStack />
        <Testimonials />
        <HomeFAQ />
        <Contact />
      </div>
    </main>
  );
}
