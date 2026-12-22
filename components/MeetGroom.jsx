"use client";

import CloudCurtain from "./CloudCurtain";

export default function MeetGroom({
  sectionRef,
  cloudProgress,
  progress,
  onMediaLoad,
}) {
  const topShift = (1 - progress) * -55;
  const bottomShift = (1 - progress) * -75;
  const figureShift = (1 - progress) * 48;
  const textShift = (1 - progress) * 28;
  const clipRight = (1 - progress) * 45;

  return (
    <section
      ref={sectionRef}
      className="relative aspect-[16/9.8] w-full overflow-x-clip overflow-y-visible bg-white"
    >
      <CloudCurtain
        progress={cloudProgress}
        className="-top-[7vw] h-[16vw]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[22%] top-[16%] z-[1] w-[34%]"
        style={{ opacity: progress * 0.5 }}
      >
        <img
          src="/sparkles.webp"
          alt=""
          onLoad={onMediaLoad}
          className="anim-sparkle-twinkle block h-auto w-full select-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[16%] -top-[1%] z-[2] w-[65%] will-change-[transform,opacity,clip-path]"
        style={{
          opacity: progress,
          transform: `translate3d(${topShift}px, ${topShift * 0.4}px, 0)`,
          clipPath: `inset(0 ${clipRight}% ${clipRight * 0.5}% 0)`,
        }}
      >
        <img
          src="/stream-top.webp"
          alt=""
          onLoad={onMediaLoad}
          className="anim-stream-flow block h-auto w-full select-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2%] bottom-[4%] z-[2] w-[84%] will-change-[transform,opacity,clip-path]"
        style={{
          opacity: progress,
          transform: `translate3d(${bottomShift}px, 0, 0)`,
          clipPath: `inset(0 ${clipRight}% 0 0)`,
        }}
      >
        <img
          src="/stream-bottom.webp"
          alt=""
          onLoad={onMediaLoad}
          className="anim-wave-undulate block h-auto w-full select-none"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 3%, black 9%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 3%, black 9%)",
          }}
        />
      </div>

      <div
        className="absolute bottom-0 right-[7%] z-[3] h-[82%] will-change-[transform,opacity]"
        style={{
          opacity: progress,
          transform: `translate3d(0, ${figureShift}px, 0)`,
        }}
      >
        <img
          src="/shiva-groom.webp"
          alt="Lord Shiva"
          onLoad={onMediaLoad}
          className="anim-divine-float block h-full w-auto max-w-[44vw] select-none object-contain"
        />
      </div>

      <div
        className="absolute left-[55%] top-[16%] z-[4] text-center will-change-[transform,opacity] sm:left-[57%] sm:top-[17%]"
        style={{
          opacity: progress,
          transform: `translate3d(-50%, ${textShift}px, 0)`,
        }}
      >
        <h1 className="font-cormorant m-0 text-[clamp(14px,3.6vw,58px)] font-normal uppercase leading-[1.08] tracking-[0.06em] text-[#364b6e]">
          Meet the
          <br />
          Groom
        </h1>
      </div>

      <div
        className="absolute left-[42%] top-[49%] z-[4] w-[min(285px,44vw)] text-center will-change-[transform,opacity] sm:left-[43%] sm:top-[50%] sm:w-[min(285px,38vw)]"
        style={{
          opacity: progress,
          transform: `translate3d(-50%, ${textShift}px, 0)`,
        }}
      >
        <p className="font-playfair m-0 mb-0.5 text-[clamp(10.5px,1.55vw,25px)] font-semibold text-[#364b6e] sm:mb-1">
          Aarav
        </p>
        <p className="font-playfair m-0 text-[clamp(8px,1.02vw,16px)] leading-[1.42] text-[#5d6f89] sm:leading-[1.45]">
          A heart of gold, a spirit
          <br />
          of joy and a love that
          <br />
          knows no bounds.
        </p>
      </div>
    </section>
  );
}
