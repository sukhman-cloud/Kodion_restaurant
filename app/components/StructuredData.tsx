import {
  buildFAQPage,
  buildItemListServices,
} from '@/app/lib/schema';
import { SITE_URL } from '@/app/data/businessInfo';
import { homeFAQs } from '@/app/data/home';
import { whatWeDoServices } from '@/app/data/home';

// Organization, LocalBusiness, and WebSite schemas are emitted globally from
// `app/layout.tsx` (see lib/schema.ts → globalGraph). This component emits
// only the schemas specific to the home page: the service ItemList mirroring
// the visible "What We Do" section, and the FAQPage mirroring HomeFAQ.tsx.

const homeServiceItems = whatWeDoServices.map((s) => ({
  name: s.title,
  description: s.description,
  url: s.href.startsWith('http') ? s.href : `${SITE_URL}${s.href}`,
}));

const serviceListSchema = buildItemListServices(homeServiceItems);
const faqPageSchema = buildFAQPage(homeFAQs);

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
    </>
  );
}
