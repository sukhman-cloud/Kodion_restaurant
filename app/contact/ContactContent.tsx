import ContactForm from './ContactForm';
import ContactInfo from './AnimatedContactInfo';
import MapEmbed from './MapEmbed';

/*
 * Server Component.
 *
 * The page chrome (hero + section shells) is plain server-rendered markup. It
 * deliberately does NOT use the shared <PageHero>/<ContentSection> components,
 * because those are Client Components that pull in framer-motion. Inlining the
 * chrome here means the only JavaScript this route ships is <ContactForm> and
 * the tiny <MapEmbed> facade — everything else is static HTML.
 */
export default function ContactContent() {
  return (
    <main className="min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative flex items-center justify-center overflow-hidden pt-20 min-h-[500px] md:min-h-[600px]">
        {/* Decorative glows — static (no JS animation), so they cost no main-thread time. */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-radial from-primary-500/25 via-primary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
          <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-gradient-radial from-secondary-500/25 via-secondary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
          <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 dark:bg-white/[0.03]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fb923c"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
              <path d="M12 12l9-5M12 12v10M12 12L3 7" />
            </svg>
            <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm uppercase tracking-wider">
              Contact Us
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Contact Kodion Softwares — Let&apos;s Build Your Next Project
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-5xl mx-auto mb-8">
            Have a web development, mobile app, or AI project in mind? Get in
            touch with Kodion Softwares&apos; team in Mohali, India to discuss
            your requirements and get a free quote. Trusted by 100+ clients
            across the US, Germany, Israel, and beyond. 5-star average on
            Upwork.
          </p>
        </div>
      </section>

      {/* ── Form + contact info ───────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] opacity-100 dark:opacity-95">
        <div className="mx-auto px-3 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      {/* ── Map ───────────────────────────────────────────────── */}
      {/* cv-auto skips render work for this below-the-fold section until scrolled near. */}
      <section className="py-16 bg-gray-50 dark:bg-[#0a0a0a] opacity-100 dark:opacity-95 cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Find Us on Map
            </h2>
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
