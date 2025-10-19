import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <div className="h-screen flex justify-center items-center w-full bg-hover">
      <div
        className="bg-background flex flex-col items-center px-6 lg:px-12 py-6 
      rounded-md max-w-[400px] w-[90%]"
      >
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="logo"
            width={500}
            height={500}
            className="h-11 w-11 "
          />
        </Link>

        <h2 className="text-2xl text-white font-bold my-5 mb-8 text-center">
          You have to log in to Snotify first to a upload song
        </h2>
        <Link
          href="/login"
          className="px-6 lg:px-12 py-6 
      rounded-md max-w-[400px] w-[100%]"
        >
          <button className="bg-black rounded-full text-primary py-3 w-full font-bold cursor-pointer hover:bg-primary hover:text-white transition-all duration-300">
            Log in to Snotify
          </button>
        </Link>
      </div>
    </div>
  );
}
