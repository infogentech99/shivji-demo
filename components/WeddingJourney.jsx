"use client";

const JOURNEY_EVENTS = [
  { title: "Haldi", meta: "14th Dec | 11 AM", side: "left", top: "4%", threshold: 0.12 },
  { title: "Ring Ceremony", meta: "14th Dec | 6 PM", side: "right", top: "20%", threshold: 0.28 },
  { title: "Sangeet", meta: "14th Dec | 8 PM", side: "left", top: "46%", threshold: 0.44 },
  { title: "Wedding", meta: "15th Dec | 12:00 PM", side: "right", top: "62%", threshold: 0.6 },
];

function smoothStep(value, min, max) {
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

export default function WeddingJourney({
  sectionRef,
  loveProgress,
  coupleProgress,
  timelineProgress,
  onMediaLoad,
}) {
  const loveTextShift = (1 - loveProgress) * 28;
  const coupleShift = (1 - coupleProgress) * 42;
  const coupleScale = 0.94 + coupleProgress * 0.06;
  const headerProgress = smoothStep(timelineProgress, 0, 0.25);
  const locationProgress = smoothStep(timelineProgress, 0.72, 1.0);

  return (
    <section
      ref={sectionRef}
      className="relative z-[5] min-h-[960px] w-full overflow-x-clip overflow-y-visible sm:min-h-0"
    >
      <img
        src="/sky-mountains.webp"
        alt="Golden sky and snowy mountains"
        onLoad={onMediaLoad}
        className="block h-auto min-h-[960px] w-full select-none object-cover object-bottom sm:min-h-0"
      />

      {/* Soft cream fade from Countdown section into golden sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[18vh]"
        style={{
          background:
            "linear-gradient(to bottom, #fffaf1 0%, rgba(255, 250, 241, 0.72) 45%, rgba(255, 250, 241, 0) 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[4]">
        <div
          className="absolute left-1/2 top-[7.5%] w-[min(740px,90vw)] text-center will-change-[transform,opacity] sm:top-[9.5%]"
          style={{
            opacity: loveProgress,
            transform: `translate3d(-50%, ${loveTextShift}px, 0)`,
          }}
        >
          <h2 className="font-playfair m-0 mb-[clamp(6px,1vw,12px)] text-[clamp(20px,2.6vw,38px)] font-medium uppercase tracking-[0.16em] text-[#544026] sm:tracking-[0.18em]">
            With All Our Love
          </h2>
          <p className="font-montserrat m-0 text-[clamp(11.5px,1.08vw,16px)] leading-[1.58] tracking-[0.02em] text-[#6f593b]">
            Thank you for sharing in our joy and making our celebration
            unforgettable.
            <br className="hidden sm:inline" /> Your love, blessings and presence
            will always be treasured.
          </p>
        </div>

        <div
          className="absolute left-1/2 top-[18%] w-[clamp(195px,48vw,540px)] will-change-[transform,opacity] sm:top-[19.5%] sm:w-[clamp(220px,36vw,540px)]"
          style={{
            opacity: coupleProgress,
            transform: `translate3d(-50%, ${coupleShift}px, 0) scale(${coupleScale})`,
          }}
        >
          <img
            src="/couple-clouds.webp"
            alt="Lord Shiva and Goddess Parvati seated on clouds"
            onLoad={onMediaLoad}
            className="anim-divine-float block h-auto w-full select-none"
          />
        </div>

        <div
          className="absolute left-1/2 top-[52.5%] w-[min(460px,88vw)] text-center will-change-[transform,opacity] sm:top-[53.5%]"
          style={{
            opacity: headerProgress,
            transform: `translate3d(-50%, ${(1 - headerProgress) * 24}px, 0)`,
          }}
        >
          <h2 className="font-playfair m-0 text-[clamp(20px,2.6vw,38px)] font-medium uppercase leading-[1.22] tracking-[0.14em] text-[#544026]">
            Our Wedding
            <br />
            Journey
          </h2>
        </div>

        <div className="absolute left-1/2 top-[60%] h-[25.5%] w-[min(640px,92vw)] -translate-x-1/2 sm:top-[61.5%] sm:h-[22.5%]">
          <div
            className="absolute bottom-[14%] left-1/2 top-0 w-[1.5px] origin-top"
            style={{
              transform: `translateX(-50%) scaleY(${timelineProgress})`,
              background:
                "linear-gradient(to bottom, rgba(92, 68, 36, 0.2) 0%, rgba(92, 68, 36, 0.72) 15%, rgba(92, 68, 36, 0.72) 85%, rgba(92, 68, 36, 0.2) 100%)",
            }}
          />

          <img
            src="/crescent-moon.webp"
            alt=""
            aria-hidden="true"
            onLoad={onMediaLoad}
            className="anim-moon-glow pointer-events-none absolute left-1/2 z-[2] h-auto w-[clamp(30px,5vw,72px)] select-none"
            style={{
              top: `${12 + timelineProgress * 52}%`,
              opacity: smoothStep(timelineProgress, 0.06, 0.28),
            }}
          />

          {JOURNEY_EVENTS.map((ev) => {
            const evProgress = smoothStep(
              timelineProgress,
              ev.threshold,
              Math.min(1, ev.threshold + 0.28)
            );
            const shiftX = (ev.side === "left" ? -1 : 1) * (1 - evProgress) * 28;

            return (
              <div
                key={ev.title}
                className={`absolute w-[42%] will-change-[transform,opacity] sm:w-[40%] ${
                  ev.side === "left"
                    ? "right-[54%] text-right sm:right-[55%]"
                    : "left-[54%] text-left sm:left-[55%]"
                }`}
                style={{
                  top: ev.top,
                  opacity: evProgress,
                  transform: `translate3d(${shiftX}px, 0, 0)`,
                }}
              >
                <h3 className="font-playfair m-0 mb-0.5 text-[clamp(13.5px,1.5vw,23px)] font-semibold text-[#4f3b21]">
                  {ev.title}
                </h3>
                <p className="font-montserrat m-0 text-[clamp(10.5px,0.95vw,14px)] text-[#705a3c]">
                  {ev.meta}
                </p>
              </div>
            );
          })}

          <div
            className="absolute bottom-0 left-1/2 w-[min(260px,80vw)] text-center will-change-[transform,opacity]"
            style={{
              opacity: locationProgress,
              transform: `translate3d(-50%, ${(1 - locationProgress) * 18}px, 0)`,
            }}
          >
            <h3 className="font-playfair m-0 mb-0.5 text-[clamp(13.5px,1.5vw,23px)] font-semibold text-[#4f3b21]">
              Location
            </h3>
            <p className="font-montserrat m-0 text-[clamp(10.5px,0.95vw,14px)] text-[#705a3c]">
              Sacred Himalayan Valley
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
