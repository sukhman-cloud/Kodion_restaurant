import Link from 'next/link';
import { contactInfo, socialLinks } from '../data/home';

/*
 * Server Component — pure presentational markup, ships zero client JavaScript.
 * It was previously a Client Component only to run framer-motion entrance
 * animations; without those it renders entirely on the server, so react-icons
 * is rendered to static SVG and never reaches the browser bundle.
 */
export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Get in Touch
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Kodion Softwares is a custom software development company based in Mohali, India. Whether you need{' '}
          <Link href="/services/web-development" className="text-primary-500 hover:text-primary-600 font-medium">web development</Link>,{' '}
          <Link href="/services/mobile-app-development" className="text-primary-500 hover:text-primary-600 font-medium">mobile apps</Link>, or{' '}
          <Link href="/services/ai-development" className="text-primary-500 hover:text-primary-600 font-medium">AI solutions</Link>{' '}
          — we&apos;re here to help. Reach out and we&apos;ll respond within 24 hours.
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-sm">
          Not sure what you need?{' '}
          <Link href="/portfolio" className="text-primary-500 hover:text-primary-600 font-medium">View our portfolio</Link>{' '}
          or{' '}
          <Link href="/about" className="text-primary-500 hover:text-primary-600 font-medium">learn more about our team</Link>.
        </p>
      </div>

      <div className="space-y-6">
        {contactInfo.map((info, index) => {
          const Icon = info.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-black dark:to-gray-900/50 dark:border dark:border-gray-800"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon className="text-white text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  {info.title}
                </h3>
                {info.details.map((detail, idx) => {
                  if (info.title === 'Phone Number') {
                    const phoneNum = detail.replace(/[\s-]/g, '');
                    return (
                      <p key={idx} className="text-gray-600 dark:text-gray-400 text-sm">
                        <a href={`tel:${phoneNum}`} className="hover:text-primary-500 transition-colors">
                          {detail}
                        </a>
                      </p>
                    );
                  }
                  if (info.title === 'Email Address') {
                    return (
                      <p key={idx} className="text-gray-600 dark:text-gray-400 text-sm">
                        <a href={`mailto:${detail}`} className="hover:text-primary-500 transition-colors">
                          {detail}
                        </a>
                      </p>
                    );
                  }
                  return (
                    <p key={idx} className="text-gray-600 dark:text-gray-400 text-sm">
                      {detail}
                    </p>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Social Links */}
      <div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">
          Follow Us
        </h3>
        <div className="flex gap-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <Link
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-100 dark:bg-black flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:text-white transition-all duration-300 dark:border dark:border-gray-800"
                aria-label={social.label}
              >
                <Icon className="text-xl" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
