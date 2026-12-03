import ScrollToTop from './components/ScrollToTop';

/*
 * Server Component.
 *
 * reCAPTCHA used to be route-gated and eagerly mounted here for /contact,
 * which pulled ~150KB+ of Google JavaScript into that route on initial load.
 * It is now lazy-loaded inside <ContactForm> on first form interaction, so no
 * route carries reCAPTCHA on its critical path. With that gone, this wrapper
 * no longer needs client-side hooks (usePathname) and stays on the server.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollToTop />
      {children}
    </>
  );
}
