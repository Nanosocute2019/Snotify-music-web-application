"use client";
import Link from "next/link";
import { LuPlus } from "react-icons/lu";
import { MdOutlineLibraryMusic } from "react-icons/md";
import { useState } from "react";
import useUserSession from "../../custom-hooks/useUserSession";
import UserSongs from "./UserSongs";

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { loading, session } = useUserSession();
  const user_id = session?.user.id;

  if (loading)
    return (
      <aside
        className={`fixed left-2 top-17 bg-background w-75 rounded-lg h-[90vh] p-2 
        overflow-y-auto overflow-x-visible ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform 
        duration-350 lg:translate-x-0`}
      >
        <div className="flex justify-between text-primary-text items-center p-2 mb-4">
          <h2 className="font-bold">Your Library</h2>
          <Link
            href="/upload-song"
            className="relative flex items-center bg-white px-3 py-1 rounded-full text-background group cursor-pointer"
          >
            <LuPlus
              size={20}
              className="transition-transform duration-300 group-hover:rotate-180 group-hover:scale-110"
            />
            <span
              className="absolute right-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1
                 bg-white text-black font-bold rounded-md shadow-full
                 opacity-0 translate-x-3 scale-90
                 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-90
                 transition-all duration-300 ease-out whitespace-nowrap z-10"
            >
              Add Song
            </span>
          </Link>
        </div>
        {[...Array(10)].map((i, index) => (
          <div key={index} className="flex gap-2 animate-pulse mb-4 ">
            <div className="w-10 h-10 rounded-md bg-zinc-700"></div>
            <div className="h-5 w-[80%] rounded-md bg-zinc-700"></div>
          </div>
        ))}
      </aside>
    );

  return (
    <>
      {session ? (
        <div>
          <aside
            className={`fixed left-2 top-17 bg-sidebar-background w-75 rounded-lg h-[90vh] p-2 
  overflow-y-auto overflow-x-visible ${
    sidebarOpen ? "translate-x-0" : "-translate-x-full"
  } transition-transform duration-350 lg:translate-x-0`}
          >
            <div className="flex justify-between text-primary-text items-center p-2 mb-4">
              <h2 className="font-bold">Your Library</h2>
              <Link
                href="/upload-song"
                className="relative flex items-center bg-white px-3 py-1 rounded-full text-background group cursor-pointer"
              >
                <LuPlus
                  size={20}
                  className="transition-transform duration-300 group-hover:rotate-180 group-hover:scale-110"
                />
                <span
                  className="absolute right-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1
                 bg-white text-black font-bold rounded-md shadow-full
                 opacity-0 translate-x-3 scale-90
                 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-90
                 transition-all duration-300 ease-out whitespace-nowrap z-10"
                >
                  Add Song
                </span>
              </Link>
            </div>

            <UserSongs userId={user_id} />
          </aside>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="fixed bottom-30 left-10 bg-black w-15 h-15 lg:hidden grid place-items-center text-white
      rounded-full z-50 cursor-pointer hover:bg-gray-800 hover:scale-110 transition-all duration-300"
          >
            <MdOutlineLibraryMusic />
          </button>
        </div>
      ) : (
        <div>
          <aside
            className={`fixed left-2 top-15 bg-background w-75 rounded-lg h-[90vh] p-2 
        overflow-y-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform 
        duration-350 lg:translate-x-0`}
          >
            <div className="py-8 text-center">
              <Link
                href="/login"
                className="bg-white px-6 py-2 rounded-full font-semibold transition-all
          hover:bg-primary hover:px-7 hover:py-3 hover:font-bold duration-300"
              >
                Login
              </Link>
              <p className="mt-4 text-white font-bold">
                Login to view your libary
              </p>
            </div>
          </aside>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="fixed bottom-30 left-10 bg-black w-15 h-15 lg:hidden grid place-items-center text-white
      rounded-full z-50 cursor-pointer hover:bg-gray-800 hover:scale-110 transition-all duration-300"
          >
            <MdOutlineLibraryMusic />
          </button>
        </div>
      )}
    </>
  );
}
