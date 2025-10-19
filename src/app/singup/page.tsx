"use client"
import Image from "next/image";
import Link from "next/link";
import {useEffect, useState} from "react";
import signUpUser from "../../../lib/auth/signUpUser";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/SupabaseClient";



export default function Page() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading,setlaoding] = useState(true);
    
        useEffect(() => {
            supabase.auth.getSession().then(({data}) => {
                if(data.session){
                    router.push('/');
                } else {
                    setlaoding(false);
                }
            })
        },[router]);


    const handleSignup = async (e : React.FormEvent) => {
        e.preventDefault();

        if(!name.trim || !email.trim() || !password.trim()) {
            setMessage("All fields are required!");
            return;
        }

        const res = await signUpUser("name", email, password);
        if(res && res.error) {
            setMessage(res.error);
        } else {
            setMessage("Singup susccessful");
            setTimeout(() => {
                router.push("/");
            }, 3000);
        }
    }
    if(loading) return null;
    return (
        <div className="h-screen flex justify-center items-center w-full bg-hover">
            <div className="bg-background flex flex-col items-center px-6 lg:px-12 py-6 
      rounded-md max-w-[400px] w-[90%]">
                <Link href="/">
                    <Image src="/images/logo.png" alt="logo" width={500} height={500}
                        className="h-11 w-11 " />
                </Link>
                <h2 className="text-2xl text-white font-bold my-2 mb-8 text-center">Sing up to Snotify</h2>
                <form onSubmit={handleSignup}>
                    {message && <p className="bg-primary font-semibold text-center mb-4 py-1">{message}</p>}
                    <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder="Your username" className="outline-none border-1 border-neutral-600 p-2 w-full rounded-md text-primary-text
                    placeholder-neutral-600 mb-6 focus:text-secondary-text"/>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder="Your Email" className="outline-none border-1 border-neutral-600 p-2 w-full rounded-md text-primary-text
                    placeholder-neutral-600 mb-6 focus:text-secondary-text"/>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} type="text" placeholder="Your Password" className="outline-none border-1 border-neutral-600 p-2 w-full rounded-md text-primary-text
                    placeholder-neutral-600 mb-6 focus:text-secondary-text"/>
                    <button className="bg-primary rounded-full text-primary-text py-3 w-full font-bold cursor-pointer">Continue</button>
                    <div className="text-secondary-text text-center my-6">
                        <span>Already have a account?</span>
                        <Link href="login" className="ml-2 text-white underline hover:text-primary transition-transform duration-500 font-semibold">
                            Log in now
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
