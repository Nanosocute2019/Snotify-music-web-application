import Image from 'next/image';
import Link from "next/link";
import { GoSearch } from 'react-icons/go';
import { MdHomeFilled } from 'react-icons/md';
import useUserSession from '../../custom-hooks/useUserSession';
import LogoutUser from '../../lib/auth/logoutUser';
import { useRouter } from 'next/navigation';


export default function Navbar() {
    const router = useRouter();
    const { session, loading } = useUserSession();

    const handleLogout = async () => {
        const result  = await LogoutUser();
       
        if(!result?.error) {
            router.push('/');
        }
    }

    return (
        <nav className="h-15 flex justify-between items-center px-6 fixed top-0 left-0 
      w-full  bg-black z-100">
            <div className="flex items-center">
                <Image
                    src="/images/logo.png"
                    alt="logo-image"
                    width={500}
                    height={500}
                    className='h-9 w-9'
                />
                <Link href="/" className="bg-background w-11 h-11 grid place-items-center text-white 
          text-3xl rounded-full ml-6 hover:bg-gray-700 transition-colors duration-350">
                    <MdHomeFilled />
                </Link>
                <div className='bg-background hidden lg:flex items-center h-11 w-90 px-3 gap-3 text-primary-text
          rounded-full ml-5 hover:bg-gray-800 transition-colors duration-350'>
                    <GoSearch className='text-primary-text shrink-0' size={22} />
                    <input className='h-full w-full outline-none placeholder:text-primary-text' type="text"
                        placeholder="What song do you want to play?" />
                </div>
            </div>
            <div className='flex items-center gap-8'>
                <div className='lg:flex hidden gap-2 text-secondary-text font-bold border-r-2 border-primary-text pr-6'>
                    <a href='/superThx' className='hover:text-primary-text transition-colors duration-350'>
                        Buy me a coffee
                    </a>
                </div>
                <div>
                    {!loading && (
                        <>
                            {session ? (
                                <button onClick={handleLogout} className='cursor-pointer place items-center bg-primary-text font-bold text-background grid px-7 py-3 rounded-full 
            hover:bg-primary  transition-colors duration-350'>Logout</button>) : (<Link
                                href="/login" className='cursor-pointer place items-center bg-primary-text font-bold text-background grid px-7 py-3 rounded-full 
            hover:bg-primary  transition-colors duration-350'>
                                Log in
                            </Link>
                            )}
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

