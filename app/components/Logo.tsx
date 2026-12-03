import Image from 'next/image';
import Link from 'next/link';

const Logo = ({ footer = false }: { footer?: boolean }) => {
  return (
    <Link
      href="/"
      aria-label="Kodion Softwares — Home"
      className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
    >
      {footer ? (
        <Image
          src="/kodion-softwares-logo-dark.png"
          alt="Kodion Softwares — custom software development company in Mohali, India"
          width={180}
          height={50}
          className="h-12 w-auto"
          sizes="180px"
        />
      ) : (
        <>
          {/* Two images, swapped via CSS — avoids hydration mismatch and JS observer */}
          <Image
            src="/kodion-softwares-logo-light.png"
            alt="Kodion Softwares — custom software development company in Mohali, India"
            width={180}
            height={50}
            priority
            fetchPriority="high"
            className="h-12 w-auto block dark:hidden"
            sizes="180px"
          />
          <Image
            src="/kodion-softwares-logo-dark.png"
            alt="Kodion Softwares — custom software development company in Mohali, India"
            aria-hidden="true"
            width={180}
            height={50}
            className="h-12 w-auto hidden dark:block"
            sizes="180px"
          />
        </>
      )}
    </Link>
  );
};

export default Logo;