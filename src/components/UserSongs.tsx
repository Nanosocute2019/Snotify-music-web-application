import Image from "next/image";
import React, { useContext } from "react";
import { supabase } from "../../lib/SupabaseClient";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "./DeleteButton";
import { PlayerContext } from "../../layouts/FrontendLayout";

type UserSongsProps = {
  userId: string | undefined;
};

export default function UserSongs({ userId }: UserSongsProps) {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("PlayerContext must be used within a PlayerProvider");
  }

  const { setQueue, setCurrentIndex } = context;
  const getUserSongs = async () => {
    const { error, data } = await supabase
      .from("songs")
      .select("*")
      .eq("user_id", userId);
    if (error) {
      console.log("fetchUserSongsError:", error.message);
    }

    return data;
  };

  const {
    data: songs,
    isLoading,
    error,
    isError,
  } = useQuery({
    queryFn: getUserSongs,
    queryKey: ["usersongs"],
  });

  const startPlayingSong = (songs: Song[], index: number) => {
    setCurrentIndex(index);
    setQueue(songs);
  };

  if (isLoading)
    return (
      <div>
        {[...Array(10)].map((i, index) => (
          <div key={index} className="flex gap-2 animate-pulse mb-4 ">
            <div className="w-10 h-10 rounded-md bg-zinc-700"></div>
            <div className="h-5 w-[80%] rounded-md bg-zinc-700"></div>
          </div>
        ))}
      </div>
    );
  if (isError)
    return <h2 className="text-center text-white text-2xl">{error.message}</h2>;

if(!songs || songs.length === 0) {
    return <h2 className="text-center text-white text-sm">You have no songs in your library</h2>;
}

  return (
    <div>
      {songs?.map((song: Song, index) => {
        return (
          <div
            className="flex relative gap-2 items-center cursor-pointer  p-2 rounded-lg 
                hover:bg-hover group"
            key={song.id}
            onClick={() => startPlayingSong(songs, index)}
          >
            <DeleteButton
              songId={song.id}
              imagePath={song.cover_image_url}
              audioPath={song.audio_url}
            />
            <Image
              src={song.cover_image_url}
              alt="cover-image"
              width={300}
              height={300}
              className="w-10 h-10 object-cover rounded-mb"
            />
            <div>
              <p className="text-primary-text font-semibold">{song.title}</p>
              <p className="text-secondary-text text-sm">By {song.artist}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
