import WobbleText from '@/app/components/WobbleText';
import PageHero from '@/app/components/page/PageHero';
import ContentSection from '@/app/components/page/ContentSection';
import FlipCard from '@/app/components/FlipCard';
import DatabaseTechCard from '@/app/components/DatabaseTechCard';
import { DBservices, databaseTechnologies } from '@/app/data/services';
import CTASection from '@/app/components/CTASection';
import { ctaContent } from '@/app/data/ctaData';
import FaqSection from '@/app/components/FaqSection';
import { databaseFaqs } from '@/app/data/faqs';

/*
 * Server Component.
 *
 * This page had `'use client'` but no state, effects, or handlers — pure
 * hydration overhead. It now renders on the server; <FlipCard> and
 * <DatabaseTechCard> are Server Components too, so the route ships no
 * page-specific JavaScript.
 */
export default function DatabaseServicesPage() {
  return (
    // id="home" + tabIndex give the global "Skip to main content" link a
    // focusable target on this route.
    <main id="home" tabIndex={-1} className="min-h-screen relative overflow-hidden focus:outline-none">
      <PageHero
        subtitle="SERVICES"
        title="Expert Database Design, Migration & Performance Optimization Services"
        description="Expert database design, migration, optimization, and security services for PostgreSQL, MySQL, MongoDB, and Redis. 95% successful migration rate and 3x average query speedup with 50+ security audits and zero breaches."
      />

      <ContentSection
        title={<WobbleText text="Database Services" className="text-5xl font-bold" />}
        subtitle="WHAT WE OFFER"
        background="white"
        className="opacity-100 dark:opacity-95 relative overflow-hidden h-[1200px]"
      >
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-20 top-[100px]">
            {DBservices.map((service, index) => (
              <FlipCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title={<WobbleText text="Databases We Work With" className="text-5xl font-bold" />}
        subtitle="TECHNOLOGIES"
        background="gray"
        className="opacity-100 dark:opacity-95 cv-auto"
      >
        <div className="max-w-7xl mx-auto">
          {/* SQL Databases */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400 mb-4 uppercase tracking-wider">SQL Databases</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {databaseTechnologies.filter((db) => db.category === 'SQL').map((db, index) => (
                <DatabaseTechCard key={db.name} {...db} index={index} />
              ))}
            </div>
          </div>

          {/* NoSQL Databases */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-green-700 dark:text-green-400 mb-4 uppercase tracking-wider">NoSQL Databases</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {databaseTechnologies.filter((db) => db.category === 'NoSQL').map((db, index) => (
                <DatabaseTechCard key={db.name} {...db} index={index} />
              ))}
            </div>
          </div>

          {/* Caching */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-4 uppercase tracking-wider">Caching & Performance</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {databaseTechnologies.filter((db) => db.category === 'Caching').map((db, index) => (
                <DatabaseTechCard key={db.name} {...db} index={index} />
              ))}
            </div>
          </div>

          {/* Search & Analytics */}
          <div>
            <h3 className="text-lg font-bold text-orange-700 dark:text-orange-400 mb-4 uppercase tracking-wider">Search & Analytics</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {databaseTechnologies.filter((db) => db.category === 'Search').map((db, index) => (
                <DatabaseTechCard key={db.name} {...db} index={index} />
              ))}
            </div>
          </div>
        </div>
      </ContentSection>

      <FaqSection faqs={databaseFaqs} />

      <CTASection content={ctaContent['/services/database']} />
    </main>
  );
}
