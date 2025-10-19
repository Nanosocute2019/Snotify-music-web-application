"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useCallback, useContext } from "react";
import {
  IoMdPause,
  IoMdPlay,
  IoMdSkipBackward,
  IoMdSkipForward,
  IoMdVolumeHigh,
  IoMdVolumeOff,
} from "react-icons/io";
import { LuRepeat, LuRepeat1 } from "react-icons/lu";
import { MdOutlineQueueMusic } from "react-icons/md";
import { PlayerContext } from "../../layouts/FrontendLayout";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsMusicPalying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [previousVolume, setPreviousVolume] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [showRemaining, setShowRemaining] = useState(false); //กดดูเวลาที่เหลือ
  const [seekTime, setSeekTime] = useState(0); //เวลาที่ลากไป
  const context = useContext(PlayerContext);
  const [repeatSong, setRepeatSong] = useState(true);

  if (!context) {
    throw new Error("player context must be within a provider");
  }

  const {
    isQueueModalOpen,
    setQueueModalOpen,
    currentMusic,
    playNext,
    playPrev,
  } = context;

  const togglePlayButton = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsMusicPalying(!isPlaying);
  }, [isPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " ") {
        const activeElement = document.activeElement;
        if (
          activeElement &&
          (activeElement.tagName === "INPUT" ||
            activeElement.tagName === "TEXTAREA" ||
            activeElement.getAttribute("contenteditable") === "true")
        ) {
          return;
        }
        e.preventDefault();
        togglePlayButton();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [togglePlayButton]); //Dependency

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setSeekTime(newTime);
  };

  const handleSeekStart = () => {
    setIsSeeking(true);
  };

  const handleSeekEnd = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
    setIsSeeking(false);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime); //set เวลาปัจจุบันของเพลง
      setDuration(audio.duration | 0);
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateTime);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateTime);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentMusic) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsMusicPalying(true);
      } catch (error) {
        console.error("Audioplay Error:", error);
        setIsMusicPalying(false);
      }
    };

    playAudio();
  }, [currentMusic]);

  //checkว่าเพลงเล่นจบหรือยัง
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (repeatSong) {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, [repeatSong, playNext]);

  if (!currentMusic) return null;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");

    return `${minutes}:${seconds}`;
  };

  const toggleTimeDisplay = useCallback(() => {
    setShowRemaining((prev) => !prev);
  }, []);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseInt(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol / 100;
    }
  };

  const toggleMute = () => {
    if (volume === 0) {
      setVolume(previousVolume);
      if (audioRef.current) {
        audioRef.current.volume = previousVolume / 100;
      }
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      if (audioRef.current) {
        audioRef.current.volume = 0;
      }
    }
  };

  //ใช้seekTimeตอนลาก,ใช้currentTimeตอนเล่น
  const displayTime = isSeeking ? seekTime : currentTime;
  const progressPercent = duration ? (displayTime / duration) * 100 : 0;

  return (
    <div
      className="fixed bottom-0 left-0 w-full bg-black text-white px4 py-3
    shadow-md z-50"
    >
      <div className="max-w-8xl w-[95%] mx-auto flex items-center justify-between">
        <audio src={currentMusic.audio_url || ""} ref={audioRef}></audio>
        <div className="flex gap-4 items-center">
          <Image
            src={currentMusic.cover_image_url || ""}
            alt="cover-image"
            width={500}
            height={500}
            className="w-13 h-13 object-bottom-cover rounded-md"
          />
          <div className="text-sm">
            <p className="text-white font-bold">{currentMusic.title}</p>
            <p className="text-secondary-text font-normal">
              {currentMusic.artist}
            </p>
          </div>
        </div>

        {/*คุมการเล่นเพลง */}
        <div className="max-w-[400px] w-full flex items-center flex-col gap-3">
          <div className="flex gap-4">
            <button className="text-xl text-secondary-text" onClick={playPrev}>
              <IoMdSkipBackward />
            </button>
            <button
              onClick={togglePlayButton}
              className="bg-white text-xl text-black w-10 h-10
            rounded-full grid place-items-center cursor-pointer
            hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <IoMdPause />
              ) : (
                <IoMdPlay className="transform translate-x-0.5" />
              )}
            </button>
            <button className="text-xl text-secondary-text" onClick={playNext}>
              <IoMdSkipForward />
            </button>
          </div>
          <div className="w-full flex justify-center items-center gap-2 group">
            <span
              onClick={toggleTimeDisplay}
              className="text-secondary-text font-normal text-sm cursor-pointer select-none transition-colors hover:text-white"
            >
              {showRemaining
                ? `-${formatTime(Math.max(duration - displayTime, 0))}`
                : formatTime(displayTime)}
            </span>

            <div className="w-full">
              <input
                onChange={handleSliderChange}
                onMouseDown={handleSeekStart}
                onMouseUp={handleSeekEnd}
                type="range"
                min="0"
                max={duration}
                value={displayTime}
                style={{
                  background: `linear-gradient(to right, #1DB954 ${progressPercent}%, #181818 ${progressPercent}%)`,
                }}
                className="w-full outline-none h-1 rounded-md appearance-none cursor-pointer 
             accent-white hover:accent-secondary-text group-hover:h-2 transition-all duration-200"
              />
            </div>

            {/* เวลาฝั่งขวา */}
            <span className="text-secondary-text font-normal text-sm">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/*ควบคุมเล่นซ้ำ*/}
        <div className="flex items-center gap-2">
          {repeatSong ? (
            <button
              onClick={() => setRepeatSong(false)}
              className="text-primary hover:text-white hover:scale-120 transition-all duration-300 cursor-pointer"
            >
              <LuRepeat1 />
            </button>
          ) : (
            <button
              onClick={() => setRepeatSong(true)}
              className="text-white hover:text-primary hover:scale-120 transition-all duration-300 cursor-pointer"
            >
              <LuRepeat />
            </button>
          )}

          <button
            onClick={() => setQueueModalOpen(!isQueueModalOpen)}
            className="text-secondary-text text-xl cursor-pointer transition-all hover:scale-110 hover:text-white"
          >
            <MdOutlineQueueMusic />
          </button>

          {/*คุมเสียง*/}
          {volume === 0 ? (
            <button
              onClick={toggleMute}
              className="text-secondary-text text-xl cursor-pointer transition-all hover:scale-110 hover:text-white"
            >
              <IoMdVolumeOff />
            </button>
          ) : (
            <button
              onClick={toggleMute}
              className="text-secondary-text text-xl cursor-pointer transition-all hover:scale-110 hover:text-white"
            >
              <IoMdVolumeHigh />
            </button>
          )}
          <input
            onChange={handleVolumeChange}
            value={volume}
            type="range"
            min="0"
            max="100"
            className="
          outline-none h-1 bg-zinc-700 accent-white appearance"
          />
        </div>
      </div>
    </div>
  );
}
