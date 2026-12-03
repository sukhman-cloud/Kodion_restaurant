import Image from "next/image";

const ReactjsBanner = () => {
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
                        src="/reactjs-development-banner.webp"
                        alt="React.js development services - component architecture and modern web applications"
                        fill
                        unoptimized
                        className="object-cover object-center"
                        priority
                        sizes="100vw"
                      />
                    </div>
  );
};

export default ReactjsBanner;
