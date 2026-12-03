import Image from "next/image";

const NextjsBanner = () => {
  return (  
            <div
          className="relative w-screen mt-[80px] overflow-hidden"
          style={{
            height: "clamp(250px, 50vw, 700px)",
            marginLeft: "calc(-51vw + 50.4%)",
            marginRight: "calc(-50vw + 50%)",
          }}
        >
          <Image
            src="/nextjs-development-banner.webp"
            alt="Next.js full-stack development services - SSR, SSG, and App Router"
            fill
            unoptimized
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
  );
};

export default NextjsBanner;
