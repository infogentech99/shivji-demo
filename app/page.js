"use client";

import { useEffect, useRef, useState } from "react";
import HeroSection from "../components/HeroSection";
import MeetGroom from "../components/MeetGroom";
import MeetBride from "../components/MeetBride";
import MarriageCountdown from "../components/MarriageCountdown";
import WeddingJourney from "../components/WeddingJourney";
import CoupleMessage from "../components/CoupleMessage";

function smoothStep(value, min, max) {
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

export default function Home() {

const audioRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio || started) return;
    try {
      audio.volume = 0.3;
      await audio.play();
      setStarted(true);
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (err) {
        console.log("Audio play failed:", err);
      }
    }
  };

  useEffect(() => {
    if (started) return;
    const handler = () => startMusic();
    window.addEventListener("click", handler);
    window.addEventListener("touchstart", handler);
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [started]);







  const heroRef = useRef(null);
  const groomRef = useRef(null);
  const brideRef = useRef(null);
  const countdownRef = useRef(null);
  const journeyRef = useRef(null);

  const [scrollState, setScrollState] = useState({
    heroBoat: 0,
    topCloud: 0,
    groom: 0,
    bride: 0,
    brideCloud: 0,
    countdown: 0,
    hands: 0,
    journeyCloud: 0,
    love: 0,
    couple: 0,
    timeline: 0,
  });

  useEffect(() => {
    const updateScroll = () => {
      const vh = window.innerHeight || 1;
      const heroEl = heroRef.current;
      const groomEl = groomRef.current;
      const brideEl = brideRef.current;
      const countdownEl = countdownRef.current;
      const journeyEl = journeyRef.current;
      if (!heroEl || !groomEl || !brideEl || !countdownEl || !journeyEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const groomRect = groomEl.getBoundingClientRect();
      const brideRect = brideEl.getBoundingClientRect();
      const countdownRect = countdownEl.getBoundingClientRect();
      const journeyRect = journeyEl.getBoundingClientRect();
      const journeyProgress = Math.max(
        0,
        Math.min(1, (vh - journeyRect.top) / Math.max(1, journeyRect.height))
      );

      setScrollState({
        heroBoat: smoothStep(-heroRect.top, 0, Math.max(1, heroRect.height * 0.72)),
        topCloud: smoothStep(vh * 1.1 - groomRect.top, 0, vh * 0.6),
        groom: smoothStep(vh * 0.95 - groomRect.top, 0, vh * 0.45),
        bride: smoothStep(vh * 0.95 - brideRect.top, 0, vh * 0.45),
        brideCloud: smoothStep(vh * 1.12 - countdownRect.top, 0, vh * 0.55),
        countdown: smoothStep(vh * 0.95 - countdownRect.top, 0, vh * 0.42),
        hands: smoothStep(vh * 1.18 - countdownRect.bottom, 0, vh * 0.36),
        journeyCloud: smoothStep(vh * 1.25 - journeyRect.top, 0, vh * 0.55),
        love: smoothStep(vh * 0.9 - journeyRect.top, 0, vh * 0.5),
        couple: smoothStep(vh * 0.72 - journeyRect.top, 0, vh * 0.48),
        timeline: smoothStep(journeyProgress, 0.38, 0.88),
      });
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const notifyResize = () => window.dispatchEvent(new Event("resize"));

  return (
    <>
    
    
    <button
        onClick={(e) => {
          e.stopPropagation();
          started ? toggleMusic() : startMusic();
        }}
        className="fixed top-4 right-4 z-50 bg-[#BC610A] text-white px-3 py-2 rounded-xl text-xl"
      >
        {playing ? "⏸" : "▶"}
      </button>

      <audio
        ref={audioRef}
        src="/assets/song.mp3"
        loop
        preload="auto"
        playsInline
      />

      <div className="fixed bottom-20 right-2 z-50 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            window.scrollBy({
              top: window.innerHeight * 0.7,
              behavior: "smooth",
            });
          }}
          className="flex flex-col items-center gap-2 text-[#BC610A]"
          aria-label="Scroll down to explore"
        >
          <span className="flex h-12 w-5 items-center justify-center rounded-full border-2 border-[#BC610A]  cursor-pointer">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m7 10 5 5 5-5" />
              <path d="m7 5 5 5 5-5" />
            </svg>
          </span>

          <span className="animate-pulse text-[10px] tracking-[1px] poppins-bold  font-bold text-[#BC610A]">
            SCROLL <br /> DOWN
          </span>
        </button>
      </div>
    
  
    <main className="w-full overflow-x-clip bg-white">
      <HeroSection
        sectionRef={heroRef}
        progress={scrollState.heroBoat}
        onMediaLoad={notifyResize}
      />

      <MeetGroom
        sectionRef={groomRef}
        cloudProgress={scrollState.topCloud}
        progress={scrollState.groom}
        onMediaLoad={notifyResize}
      />

      <MeetBride
        sectionRef={brideRef}
        progress={scrollState.bride}
        onMediaLoad={notifyResize}
      />

      <MarriageCountdown
        sectionRef={countdownRef}
        topCloudProgress={scrollState.brideCloud}
        bottomCloudProgress={scrollState.journeyCloud}
        progress={scrollState.countdown}
        handsProgress={scrollState.hands}
        onMediaLoad={notifyResize}
      />

      <WeddingJourney
        sectionRef={journeyRef}
        loveProgress={scrollState.love}
        coupleProgress={scrollState.couple}
        timelineProgress={scrollState.timeline}
        onMediaLoad={notifyResize}
      />

      <CoupleMessage onMediaLoad={notifyResize} />
    </main>
      </>
  );
}
