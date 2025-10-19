import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="h-screen flex justify-center items-center w-full bg-hover gap-5">
      <div
        className="bg-background flex flex-col items-center px-6 lg:px-12 py-19 
      rounded-md max-w-[400px] w-[90%]">
        <Image
            src="/images/Qrcode-pay.jpg"
            alt="logo"
            width={500}
            height={500}
            className="h-100 w-100 mt-0 rounded-md"
          />
      </div>
      <div
        className="bg-background flex flex-col  px-6 lg:px-12 py-35 
      rounded-md max-w-[400px] w-[90%]"
      >
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="logo"
            width={500}
            height={500}
            className="h-11 w-11 mt-0"
          />
        </Link>

        <h2 className="text-2xl text-white font-bold my-5 mb-8 text-base-center">
          This is the demo version. but you can donate to support me.
        </h2>
        <h2 className="text-2xl text-white font-bold my-5 mb-8 text-left">
          Thank you!
        </h2>
      </div>
    </div>
  );
}
