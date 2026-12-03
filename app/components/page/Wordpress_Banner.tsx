import Image from "next/image";

const Wordpress_Banner = () => {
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
        src="/wordpress-development-services-banner.jpg"
        alt="WordPress development services - custom themes, WooCommerce and headless CMS"
        fill
        unoptimized
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
    </div>
  )
}

export default Wordpress_Banner









