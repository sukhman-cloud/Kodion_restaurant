import Image from "next/image";

/*
 * Hero banner image for the web-development page. This is the LCP element, so
 * it keeps `priority` (preloaded) and now declares `sizes` — without it Next
 * served a full-width source on every viewport.
 */
const Bannersub = () => {
  return (
    <div className="relative h-[350px]">
      <Image
        src="/custom-web-development-services.webp"
        alt="Custom web application development by Kodion Softwares"
        fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="object-cover"
        priority
        fetchPriority="high"
      />
    </div>
  );
};

export default Bannersub;
