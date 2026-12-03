import Image from "next/image";

const Flutter_Banner = () => {
  return (
    <section
      aria-labelledby="flutter-page-heading"
      className="relative w-screen mt-[80px] overflow-hidden"
      style={{
        height: "clamp(250px, 50vw, 700px)",
        marginLeft: "calc(-51vw + 50.4%)",
        marginRight: "calc(-50vw + 50%)",
      }}
    >
      <Image
        src="/flutter-app-development-banner.webp"
        alt="Flutter cross-platform app development for iOS, Android, Web and Desktop"
        fill
        unoptimized
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <h1
        id="flutter-page-heading"
        className="sr-only"
      >
        Flutter App Development Services — Cross-Platform Apps for iOS, Android, Web & Desktop
      </h1>
    </section>
  );
};

export default Flutter_Banner;