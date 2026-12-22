
"use client";

const FINALE_MOTES = [
  { left: "16%", top: "48%", size: 8, delay: "0s", duration: "5.5s" },
  { left: "24%", top: "68%", size: 10, delay: "-1.8s", duration: "6.5s" },
  { left: "78%", top: "36%", size: 9, delay: "-3.1s", duration: "5.8s" },
  { left: "84%", top: "62%", size: 11, delay: "-0.9s", duration: "6.8s" },
  { left: "44%", top: "78%", size: 9, delay: "-2.4s", duration: "5.2s" },
  { left: "60%", top: "82%", size: 8, delay: "-4.2s", duration: "6.1s" },
];

export default function CoupleMessage({ onMediaLoad }) {
  return (
    <section className="relative z-[6] min-h-[580px] w-full overflow-hidden sm:min-h-0">

      {/* Background */}
      <img
        src="/pond-backdrop.webp"
        alt="Golden lotus pond and sunset sky"
        onLoad={onMediaLoad}
        className="block h-auto min-h-[580px] w-full select-none object-cover object-bottom sm:min-h-0"
      />

      {/* Soft sky bridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[14vh]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(226,224,222,.78), rgba(251,240,214,.48) 45%, transparent)",
        }}
      />

      {/* Pond sunlight */}
      <div
        aria-hidden="true"
        className="anim-pond-shimmer pointer-events-none absolute inset-x-[22%] bottom-[6%] z-[2] h-[24%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,244,196,.55), rgba(255,232,165,.2) 48%, transparent 75%)",
        }}
      />

      {/* Golden motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
      >
        {FINALE_MOTES.map((mote, index) => (
          <span
            key={index}
            className="anim-mote-drift absolute rounded-full"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              background:
                "radial-gradient(circle, rgba(255,245,200,.95), rgba(255,222,138,0) 70%)",
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* Lotus Parchment Scroll */}
      <div
        className="
          absolute left-1/2 top-[7%] z-[4]
          w-[84%] -translate-x-1/2
          sm:top-[10.5%] sm:w-[64%]
          max-w-[820px]
        "
      >
        <div className="anim-scroll-hover relative w-full [container-type:inline-size]">

          <img
            src="/lotus-scroll.webp"
            alt="Floral lotus parchment scroll"
            onLoad={onMediaLoad}
            className="block h-auto w-full select-none"
          />

          {/* Message */}
          <div
            className="
              pointer-events-none absolute left-1/2
              top-[35.5%] w-[62%]
              -translate-x-1/2 text-center
            "
          >
            {/* Heading - Playfair Display */}
            <h2
              className="
                m-0 mb-[2.1cqw]
                text-[clamp(8.5px,2.55cqw,19.5px)]
                font-medium leading-[1.36]
                text-[#543b1d]
              "
              style={{
                fontFamily: "var(--font-playfair), serif",
              }}
            >
              A celebration of love is just around
              <br />
              the corner, and it wouldn&apos;t be
              <br />
              complete without you!
            </h2>

            {/* Description */}
            <p
              className="
                m-0 mb-[2.3cqw]
                text-[clamp(6.8px,1.92cqw,13.5px)]
                leading-[1.58]
                text-[#6a502d]
              "
              style={{
                fontFamily: "var(--font-montserrat), sans-serif",
              }}
            >
              Come be a part of our happiness as we create
              <br />
              wonderful memories filled with joyful moments,
              <br />
              soulful music, laughter, and dancing. Your presence
              <br />
              will make every celebration even more special.
            </p>

            {/* Signature */}
            <p
              className="
                m-0 text-[clamp(7.5px,2.2cqw,16.5px)]
                leading-[1.6] text-[#543b1d]
              "
              style={{
                fontFamily: "var(--font-playfair), serif",
              }}
            >
              With Love &amp; Gratitude,

              <span className="mt-[0.5cqw] block font-semibold tracking-[0.04em]">
                Aarav &amp; Kiara
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
