"use client";
import Image from "next/image";
import { IoMdPlay } from "react-icons/io";
import { supabase } from "../../lib/SupabaseClient";
import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { PlayerContext } from "../../layouts/FrontendLayout";

export default function ALLsongs() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("PlayerContext must be used within a PlayerProvider");
  }

  const { setQueue, setCurrentIndex } = context;
  const getAllsongs = async () => {
    const { data, error } = await supabase.from("songs").select("*");

    if (error) {
      console.log("fectchALLsongsError:", error);
    }

    return data;
  };

  const {
    data: songs,
    isLoading,
    error,
    isError,
  } = useQuery({
    queryFn: getAllsongs,
    queryKey: ["allsongs"],
  });

  const startPlayingSong = (songs: Song[], index: number) => {
    setCurrentIndex(index);
    setQueue(songs);
  };

  if (isLoading)
    return (
      <div className="min-h-[90vh] bg-background my-15 p-4 lg:ml-80 rounded-lg mx-4">
        <h2 className="text-3xl text-white font-bold">All songs</h2>
        <div
          className="animate-pulse grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-3
        xl:grid-cols-5">
          {[...Array(10)].map((i, index) => (
          <div key={index}>
            <div className="w-full h-50 rounded-md mb-2 bg-zinc-700"></div>
            <div className="h-3 w-[80%] bg-zinc-700 rounded-md"></div>
          </div>
          ))}
        </div>
      </div>
    );

  if (isError) {
    return (
      <div className="min-h-[90vh] bg-background my-15 p-4 lg:ml-80 rounded-lg mx-4">
        <h2 className="text-3xl text-white font-bold">All songs</h2>
        <h2 className="text-center text-white text-2xl">{error.message}</h2>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] bg-background my-15  p-4 lg:ml-80 rounded-lg mx-2">
      <h2 className="text-3xl text-white font-bold">All songs</h2>
      <div
        className="grid gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-3
        xl:grid-cols-5 "
      >
        {songs?.map((song: Song, index) => {
          return (
            <div
              className="top-2 bg-background relative p-3 cursor-pointer rounded-md
          hover:bg-hover group"
              key={song.id}
              onClick={() => startPlayingSong(songs, index)}
            >
              <button
                className="bg-primary w-12 h-12 rounded-full grid 
            place-items-center absolute bottom-8 opacity-0 right-5  
            group-hover:opacity-100 group-hover:bottom-18 tramsition-all 
            duration-250 ease-in-out cursor-pointer"
              >
                <IoMdPlay />
              </button>
              <Image
                src={song.cover_image_url}
                alt="cover-image"
                width={500}
                height={500}
                className="w-70 h-70 object-cover rounded-md"
              />
              <div className="mt-2">
                <p className="text-primary-text font-semibold">{song.title}</p>
                <p className="text-secondary-text text-sm">By {song.artist}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
