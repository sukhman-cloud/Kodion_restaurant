import Image from "next/image";

const NodeJsBanner = () => {
  return (
    <section
      aria-labelledby="nodejs-page-heading"
      className="relative w-screen mt-[80px] overflow-hidden"
      style={{
        height: "clamp(250px, 50vw, 700px)",
        marginLeft: "calc(-51vw + 50.4%)",
        marginRight: "calc(-50vw + 50%)",
      }}
    >
      <Image
        src="/nodejs-backend-development-banner.jpg"
        alt="Node.js backend development - APIs, microservices and real-time applications"
        fill
        unoptimized
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <h1
        id="nodejs-page-heading"
        className="sr-only"
      >
        Node.js Development Services — Scalable APIs, Microservices & Real-Time Backends
      </h1>
    </section>
  )
}

export default NodeJsBanner