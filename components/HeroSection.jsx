"use client";

export default function HeroSection({ sectionRef, progress, onMediaLoad }) {
  const boatTop = 86 - progress * 32;
  const boatScale = 1.04 - progress * 0.7;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[74svh] w-full overflow-hidden sm:min-h-0"
    >
      <img
        src="/hero-river.webp"
        alt="Moonlit mountain valley and lotus river"
        onLoad={onMediaLoad}
        className="block h-[74svh] min-h-[500px] w-full object-cover object-center sm:h-auto sm:min-h-0 sm:object-fill"
      />

      <div
        className="pointer-events-none absolute left-1/2 z-[3] w-[44%] origin-[50%_84%] will-change-[transform,top] sm:w-[36%]"
        style={{
          top: `${boatTop}%`,
          transform: `translate3d(-50%, -84%, 0) scale(${boatScale})`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[75%] z-[1] h-[15%] w-[74%] -translate-x-1/2 rounded-full blur-[7px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(2, 10, 30, 0.92) 0%, rgba(3, 18, 52, 0.68) 46%, rgba(4, 24, 64, 0.25) 72%, rgba(4, 24, 64, 0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[81%] z-[1] h-[12%] w-[58%] -translate-x-1/2 rounded-full blur-[6px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(138, 96, 38, 0.32) 0%, rgba(18, 42, 86, 0.38) 52%, rgba(4, 20, 56, 0) 85%)",
          }}
        />
        <div
          aria-hidden="true"
          className="anim-wake-ripple absolute left-1/2 top-[79%] z-[2] h-[9%] w-[76%] rounded-full border-b-2 border-[rgba(198,224,255,0.36)] shadow-[0_4px_10px_rgba(178,212,255,0.2)] blur-[1.2px]"
        />
        <img
          src="/hero-boat.webp"
          alt="Lord Shiva and Goddess Parvati in a garlanded boat"
          onLoad={onMediaLoad}
          className="anim-boat-bob relative z-[3] block h-auto w-full select-none drop-shadow-[0_6px_12px_rgba(2,11,32,0.68)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[16%]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 252, 246, 0.72) 58%, #ffffff 100%)",
        }}
      />
    </section>
  );
}
