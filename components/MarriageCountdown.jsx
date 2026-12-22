"use client";

import { useEffect, useRef, useState } from "react";
import CloudCurtain, { CLOUD_MASKS } from "./CloudCurtain";

const TARGET_DATE = new Date(2027, 1, 15, 1, 0, 0).getTime();
const SCRATCH_CANVAS_SIZE = 260;

const BACKDROP_CLOUDS = [
  { src: "/cloud3.webp", left: "-10%", top: "2%", width: "40%", opacity: 0.55, from: "left" },
  { src: "/cloud1.webp", left: "26%", top: "-4%", width: "36%", opacity: 0.42, from: "right" },
  { src: "/cloud2.webp", left: "62%", top: "4%", width: "40%", opacity: 0.52, from: "right" },
  { src: "/cloud2.webp", left: "-8%", top: "42%", width: "36%", opacity: 0.46, from: "left" },
  { src: "/cloud1.webp", left: "68%", top: "44%", width: "36%", opacity: 0.48, from: "right" },
  { src: "/cloud3.webp", left: "6%", bottom: "2%", width: "42%", opacity: 0.52, from: "left" },
  { src: "/cloud2.webp", left: "54%", bottom: "0%", width: "42%", opacity: 0.52, from: "right" },
];

function getCountdownParts() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return [
    { key: "days", label: "LOTUS OF DAYS", value: String(days).padStart(2, "0") },
    { key: "hours", label: "LOTUS OF HOURS", value: String(hours).padStart(2, "0") },
    { key: "minutes", label: "LOTUS OF MINUTES", value: String(minutes).padStart(2, "0") },
    { key: "seconds", label: "LOTUS OF SECONDS", value: String(seconds).padStart(2, "0") },
  ];
}

export default function MarriageCountdown({
  sectionRef,
  topCloudProgress,
  bottomCloudProgress,
  progress,
  handsProgress,
  onMediaLoad,
}) {
  const canvasRefs = useRef({});
  const drawingRef = useRef({ activeKey: null, lastX: 0, lastY: 0, strokes: 0 });

  const [scratchedMap, setScratchedMap] = useState({
    days: false,
    hours: false,
    minutes: false,
    seconds: false,
  });

  const [countdown, setCountdown] = useState([
    { key: "days", label: "LOTUS OF DAYS", value: "--" },
    { key: "hours", label: "LOTUS OF HOURS", value: "--" },
    { key: "minutes", label: "LOTUS OF MINUTES", value: "--" },
    { key: "seconds", label: "LOTUS OF SECONDS", value: "--" },
  ]);

  useEffect(() => {
    setCountdown(getCountdownParts());
    const timer = setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const img = new window.Image();
    img.onload = () => {
      ["days", "hours", "minutes", "seconds"].forEach((key) => {
        const canvas = canvasRefs.current[key];
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.clearRect(0, 0, SCRATCH_CANVAS_SIZE, SCRATCH_CANVAS_SIZE);
        ctx.save();
        ctx.beginPath();
        ctx.arc(
          SCRATCH_CANVAS_SIZE / 2,
          SCRATCH_CANVAS_SIZE / 2,
          SCRATCH_CANVAS_SIZE / 2,
          0,
          Math.PI * 2
        );
        ctx.clip();
        ctx.drawImage(
          img,
          36,
          24,
          256,
          256,
          0,
          0,
          SCRATCH_CANVAS_SIZE,
          SCRATCH_CANVAS_SIZE
        );
        ctx.restore();
      });
    };
    img.src = "/scratch-me.webp";
  }, []);

  const scratchAt = (canvas, x, y, fromX, fromY) => {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 44;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const getCanvasPoint = (canvas, e) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * SCRATCH_CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * SCRATCH_CANVAS_SIZE,
    };
  };

  const checkScratchedRatio = (key, canvas) => {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const { data } = ctx.getImageData(
      0,
      0,
      SCRATCH_CANVAS_SIZE,
      SCRATCH_CANVAS_SIZE
    );
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total += 1;
      if (data[i] < 32) cleared += 1;
    }
    if (total > 0 && cleared / total >= 0.36) {
      setScratchedMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    }
  };

  const handleScratchStart = (key, e) => {
    if (scratchedMap[key]) return;
    const canvas = canvasRefs.current[key];
    if (!canvas) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(canvas, e);
    drawingRef.current = { activeKey: key, lastX: pt.x, lastY: pt.y, strokes: 1 };
    scratchAt(canvas, pt.x, pt.y, pt.x, pt.y);
  };

  const handleScratchMove = (key, e) => {
    if (drawingRef.current.activeKey !== key || scratchedMap[key]) return;
    const canvas = canvasRefs.current[key];
    if (!canvas) return;
    const pt = getCanvasPoint(canvas, e);
    scratchAt(
      canvas,
      pt.x,
      pt.y,
      drawingRef.current.lastX,
      drawingRef.current.lastY
    );
    drawingRef.current.lastX = pt.x;
    drawingRef.current.lastY = pt.y;
    drawingRef.current.strokes += 1;
    if (drawingRef.current.strokes % 6 === 0) {
      checkScratchedRatio(key, canvas);
    }
  };

  const handleScratchEnd = (key) => {
    if (drawingRef.current.activeKey !== key) return;
    drawingRef.current.activeKey = null;
    const canvas = canvasRefs.current[key];
    if (canvas) checkScratchedRatio(key, canvas);
  };

  const allRevealed = Object.values(scratchedMap).every(Boolean);
  const leftHandShift = (1 - handsProgress) * -36;
  const rightHandShift = (1 - handsProgress) * 36;
  const textShift = (1 - progress) * 28;

  return (
    <section
      ref={sectionRef}
      className="relative z-[8] flex w-full flex-col justify-between overflow-x-clip overflow-y-visible pt-[clamp(64px,10vw,136px)]"
      style={{
        background:
          "linear-gradient(to bottom, #ffffff 0%, #fff9ec 18%, #fff4dd 74%, #fffaf1 100%)",
      }}
    >
      <CloudCurtain
        progress={topCloudProgress}
        className="-top-[8vw] h-[20vw] sm:-top-[6vw] sm:h-[15vw]"
        style={{ zIndex: 3 }}
      />

      {/* Soft dreamy cloud backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {BACKDROP_CLOUDS.map((cloud, index) => {
          const maskImage = CLOUD_MASKS[cloud.src];
          return (
            <img
              key={index}
              src={cloud.src}
              alt=""
              className={`absolute h-auto select-none ${
                cloud.from === "left" ? "cloud-float-ltr" : "cloud-float-rtl"
              }`}
              style={{
                left: cloud.left,
                top: cloud.top,
                bottom: cloud.bottom,
                width: cloud.width,
                opacity: cloud.opacity,
                filter: "blur(8px) brightness(1.06)",
                maskImage,
                WebkitMaskImage: maskImage,
              }}
            />
          );
        })}
      </div>

      <div
        className="relative z-10 mx-auto box-border w-full max-w-[820px] px-2.5 pb-[clamp(14px,2.2vw,28px)] pt-[clamp(10px,1.5vw,20px)] text-center will-change-[transform,opacity] sm:px-5"
        style={{
          opacity: progress,
          transform: `translate3d(0, ${textShift}px, 0)`,
        }}
      >
        <h2 className="font-playfair m-0 text-[clamp(22px,3vw,40px)] font-medium uppercase tracking-[0.18em] text-[#553c1b] sm:tracking-[0.22em]">
          COUNTDOWN
        </h2>
        <p className="font-montserrat mb-[clamp(18px,2.4vw,28px)] mt-1.5 text-[clamp(10px,0.95vw,12.5px)] font-medium uppercase tracking-[0.18em] text-[#7c623d] sm:tracking-[0.22em]">
          A TIMELESS MOMENT AWAITS US
        </p>

        <div className="grid grid-cols-4 items-start justify-items-center gap-1.5 sm:gap-[clamp(14px,2.2vw,28px)]">
          {countdown.map((item) => (
            <div
              key={item.key}
              className="flex flex-col items-center gap-[clamp(8px,1.1vw,12px)]"
            >
              <div
                className="relative flex h-[clamp(66px,17vw,150px)] w-[clamp(66px,17vw,150px)] select-none items-center justify-center overflow-hidden rounded-full border border-[rgba(196,158,69,0.6)] shadow-[0_10px_28px_rgba(194,152,62,0.18),inset_0_0_18px_rgba(255,255,255,0.85)]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 42%, #fffef8 0%, #fdf0c6 70%, #f5dc88 100%)",
                }}
              >
                <div className="pointer-events-none absolute inset-[clamp(4px,0.6vw,7px)] rounded-full border border-dashed border-[rgba(182,142,56,0.55)]" />
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[58%] w-[58%] opacity-[0.22]"
                >
                  <path
                    d="M32 10C26 20 26 34 32 46C38 34 38 20 32 10Z"
                    fill="#c89a38"
                  />
                  <path
                    d="M17 18C18 30 24 40 32 46C28 34 24 24 17 18Z"
                    fill="#d7ad52"
                  />
                  <path
                    d="M47 18C46 30 40 40 32 46C36 34 40 24 47 18Z"
                    fill="#d7ad52"
                  />
                  <path
                    d="M10 30C16 40 23 45 32 47C25 40 18 35 10 30Z"
                    fill="#e1bd6c"
                  />
                  <path
                    d="M54 30C48 40 41 45 32 47C39 40 46 35 54 30Z"
                    fill="#e1bd6c"
                  />
                </svg>
                <span className="font-playfair relative z-[2] text-[clamp(20px,3.2vw,44px)] font-semibold leading-none tabular-nums text-[#553c1b]">
                  {item.value}
                </span>
                <canvas
                  ref={(el) => {
                    canvasRefs.current[item.key] = el;
                  }}
                  width={SCRATCH_CANVAS_SIZE}
                  height={SCRATCH_CANVAS_SIZE}
                  aria-label={`Scratch to reveal ${item.label}`}
                  onPointerDown={(e) => handleScratchStart(item.key, e)}
                  onPointerMove={(e) => handleScratchMove(item.key, e)}
                  onPointerUp={() => handleScratchEnd(item.key)}
                  onPointerCancel={() => handleScratchEnd(item.key)}
                  className="absolute inset-0 z-[5] h-full w-full touch-none cursor-crosshair rounded-full transition-opacity duration-500 ease-out"
                  style={{
                    opacity: scratchedMap[item.key] ? 0 : 1,
                    pointerEvents: scratchedMap[item.key] ? "none" : "auto",
                  }}
                />
              </div>
              <span className="font-montserrat text-center text-[clamp(9px,0.95vw,11.5px)] font-medium uppercase leading-[1.25] tracking-[0.05em] text-[#775d39] sm:whitespace-nowrap sm:tracking-[0.12em]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="font-montserrat mt-[clamp(16px,2.2vw,26px)] inline-block rounded-full border border-[rgba(206,174,102,0.45)] bg-white/90 px-[clamp(14px,2vw,22px)] py-[clamp(6px,0.7vw,8px)] text-[clamp(9.5px,0.88vw,11.5px)] font-medium uppercase tracking-[0.15em] text-[#7c623d] shadow-[0_4px_14px_rgba(176,138,58,0.12)] sm:tracking-[0.18em]">
          {allRevealed
            ? "✦ DECEMBER 15 • 12:00 PM ✦"
            : "+ SCRATCH TO REVEAL +"}
        </div>
      </div>

      {/* Hands meeting from left and right */}
      <div className="relative z-[12] mt-[clamp(10px,1.5vw,18px)] aspect-[100/40] w-full sm:aspect-[100/34]">
        <div
          className="pointer-events-none absolute bottom-[13%] left-0 z-[4] w-[70%] will-change-[transform,opacity]"
          style={{
            opacity: Math.min(1, handsProgress * 1.35),
            transform: `translate3d(${leftHandShift}vw, 0, 0)`,
          }}
        >
          <img
            src="/hand-bride.webp"
            alt="Bride hand"
            onLoad={onMediaLoad}
            className="anim-hand-breath block h-auto w-full select-none"
          />
        </div>

        <div
          className="pointer-events-none absolute bottom-0 right-0 z-[3] w-[59%] will-change-[transform,opacity]"
          style={{
            opacity: Math.min(1, handsProgress * 1.35),
            transform: `translate3d(${rightHandShift}vw, 0, 0)`,
          }}
        >
          <img
            src="/hand-groom.webp"
            alt="Groom hand"
            onLoad={onMediaLoad}
            className="anim-hand-breath block h-auto w-full select-none"
          />
        </div>
      </div>

      <CloudCurtain
        progress={bottomCloudProgress}
        className="-bottom-[8vw] h-[20vw] sm:-bottom-[6vw] sm:h-[15vw]"
        style={{ zIndex: 9 }}
      />
    </section>
  );
}
