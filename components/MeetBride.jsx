"use client";

export default function MeetBride({ sectionRef, progress, onMediaLoad }) {
  const figureShift = (1 - progress) * 48;
  const fabricShift = (1 - progress) * 70;
  const textShift = (1 - progress) * 28;

  return (
    <section
      ref={sectionRef}
      className="relative aspect-[16/9.8] w-full overflow-x-clip overflow-y-visible bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[31%] top-[32%] z-[1] w-[24%]"
        style={{ opacity: progress * 0.85 }}
      >
        <img
          src="/sparkles.webp"
          alt=""
          onLoad={onMediaLoad}
          className="anim-sparkle-twinkle block h-auto w-full select-none"
          style={{ animationDelay: "-1.5s" }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2%] top-[20%] z-[2] w-[45%] will-change-[transform,opacity]"
        style={{
          opacity: progress,
          transform: `translate3d(${fabricShift}px, 0, 0)`,
        }}
      >
        <img
          src="/bride-fabric.webp"
          alt=""
          onLoad={onMediaLoad}
          className="anim-silk-flutter block h-auto w-full select-none"
          style={{
            maskImage:
              "linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.5) 3%, black 9%)",
            WebkitMaskImage:
              "linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.5) 3%, black 9%)",
          }}
        />
      </div>

      <div
        className="absolute bottom-0 left-[14%] z-[3] h-[82%] will-change-[transform,opacity]"
        style={{
          opacity: progress,
          transform: `translate3d(0, ${figureShift}px, 0)`,
        }}
      >
        <img
          src="/bride.webp"
          alt="Goddess Parvati"
          onLoad={onMediaLoad}
          className="anim-divine-float block h-full w-auto max-w-[38vw] select-none object-contain"
          style={{ animationDelay: "-2s" }}
        />
      </div>

      <div
        className="absolute left-1/2 top-[34%] z-[4] text-center will-change-[transform,opacity]"
        style={{
          opacity: progress,
          transform: `translate3d(-50%, ${textShift}px, 0)`,
        }}
      >
        <h2 className="font-cormorant m-0 text-[clamp(14px,3.6vw,58px)] font-normal uppercase leading-[1.08] tracking-[0.06em] text-[#364b6e]">
          Meet the
          <br />
          Bride
        </h2>
      </div>

      <div
        className="absolute left-[57%] top-[62%] z-[4] w-[min(295px,44vw)] text-center will-change-[transform,opacity] sm:w-[min(295px,39vw)]"
        style={{
          opacity: progress,
          transform: `translate3d(-50%, ${textShift}px, 0)`,
        }}
      >
        <p className="font-cormorant m-0 mb-0.5 text-[clamp(11px,1.85vw,29px)] font-semibold tracking-[0.03em] text-[#364b6e] sm:mb-1">
          Kiara
        </p>
        <p className="font-playfair m-0 text-[clamp(8px,1.02vw,16px)] leading-[1.42] text-[#5d6f89] sm:leading-[1.45]">
          A beautiful soul filled
          <br />
          with kindness, elegance and
          <br />
          endless aspirations.
        </p>
      </div>
    </section>
  );
}
