import Image from "next/image";

const React_Native_Banner = () => {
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
        src="/react-native-app-development-banner.webp"
        alt="React Native mobile app development for iOS and Android"
        fill
        unoptimized
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
    </div>
  )
}

export default React_Native_Banner