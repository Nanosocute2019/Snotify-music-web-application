import React from "react";
import { FaTrash } from "react-icons/fa";
import { supabase } from "../../lib/SupabaseClient";
import { useQueryClient } from "@tanstack/react-query";

type DeleteButtonProps = {
  songId: number;
  imagePath: string;
  audioPath: string;
};

export default function DeleteButton({
  songId,
  imagePath,
  audioPath,
}: DeleteButtonProps) {
  const queryclient = useQueryClient();
  const deleteSong = async () => {
    //ลบไฟล์รูปภาพ
    const { error: imageError } = await supabase.storage
      .from("cover-images")
      .remove([imagePath]);

    if (imageError) {
      console.log("ImageDeleteError:", imageError.message);
      return;
    }
    //ลบไฟล์เพลง
    const { error: audioError } = await supabase.storage
      .from("songs")
      .remove([audioPath]);

    if (audioError) {
      console.log("AudioDeleteError:", audioError.message);
      return;
    }

    //ลบเพลงจากฐานข้อมูล
    const { error: deletebError } = await supabase
      .from("songs")
      .delete()
      .eq("id", songId);

    if (deletebError) {
      console.log("TableDeleteError:", deletebError.message);
      return;
    }

    queryclient.setQueryData(["allSongs"], (oldData: any) => {
      if (!oldData) return oldData;
      return oldData.filter((song: any) => song.id !== songId);
    });

    queryclient.setQueryData(["userSongs"], (oldData: any) => {
      if (!oldData) return oldData;
      return oldData.filter((song: any) => song.id !== songId);
    });

    queryclient.invalidateQueries({ queryKey: ["allSongs"] });
    queryclient.invalidateQueries({ queryKey: ["userSongs"] });
  };

  return (
    <div >
      <button
        onClick={deleteSong}
        className="text-secondary-text absolute right-2 top-1/2 
                      -translate-y-1/2  opacity-0 -translate-x-10 cursor-pointer  group-hover:-translate-x-5 group-hover:opacity-100
                      hover:text-red-600 transition-all duration-300"
      >
        <FaTrash />
      </button>
    </div>
  );
}
