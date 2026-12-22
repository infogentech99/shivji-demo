"use client";

export const CLOUD_MASKS = {
  "/cloud1.webp":
    "linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.28) 12%, rgba(0, 0, 0, 0.78) 24%, black 36%)",
  "/cloud2.webp":
    "linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.28) 12%, rgba(0, 0, 0, 0.78) 24%, black 36%)",
  "/cloud3.webp": "none",
};

const CURTAIN_CLOUDS = [
  {
    id: "cloud-left-outer",
    src: "/cloud3.webp",
    from: "left",
    left: "-5%",
    top: "12%",
    width: "clamp(105px, 27vw, 520px)",
    maxOpacity: 0.84,
    blur: "2.5px",
    duration: "12s",
    delay: "0s",
  },
  {
    id: "cloud-left-inner",
    src: "/cloud1.webp",
    from: "left",
    left: "12%",
    top: "6%",
    width: "clamp(100px, 25vw, 480px)",
    maxOpacity: 0.86,
    blur: "2px",
    duration: "13s",
    delay: "-2s",
  },
  {
    id: "cloud-center-left",
    src: "/cloud3.webp",
    from: "left",
    left: "28%",
    top: "14%",
    width: "clamp(115px, 28vw, 540px)",
    maxOpacity: 0.88,
    blur: "2px",
    duration: "14s",
    delay: "-4s",
  },
  {
    id: "cloud-center-right",
    src: "/cloud3.webp",
    from: "right",
    left: "47%",
    top: "10%",
    width: "clamp(115px, 28vw, 540px)",
    maxOpacity: 0.88,
    blur: "2px",
    duration: "13s",
    delay: "-1s",
  },
  {
    id: "cloud-right-inner",
    src: "/cloud2.webp",
    from: "right",
    left: "65%",
    top: "6%",
    width: "clamp(100px, 25vw, 480px)",
    maxOpacity: 0.86,
    blur: "2px",
    duration: "12s",
    delay: "-3s",
  },
  {
    id: "cloud-right-outer",
    src: "/cloud3.webp",
    from: "right",
    left: "79%",
    top: "12%",
    width: "clamp(105px, 27vw, 520px)",
    maxOpacity: 0.84,
    blur: "2.5px",
    duration: "11s",
    delay: "-5s",
  },
];

export default function CloudCurtain({ progress, className = "", style = {} }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-[5] ${className}`}
      style={style}
    >
      {CURTAIN_CLOUDS.map((cloud) => {
        const direction = cloud.from === "left" ? -1 : 1;
        const translateX = direction * (1 - progress) * 55;
        const maskImage = CLOUD_MASKS[cloud.src];

        return (
          <div
            key={cloud.id}
            className="absolute will-change-[transform,opacity]"
            style={{
              left: cloud.left,
              top: cloud.top,
              width: cloud.width,
              opacity: progress * cloud.maxOpacity,
              transform: `translate3d(${translateX}vw, 0, 0)`,
            }}
          >
            <img
              src={cloud.src}
              alt=""
              className={`block h-auto w-full select-none ${
                cloud.from === "left" ? "cloud-float-ltr" : "cloud-float-rtl"
              }`}
              style={{
                filter: `blur(${cloud.blur}) brightness(1.06)`,
                maskImage,
                WebkitMaskImage: maskImage,
                animationDuration: cloud.duration,
                animationDelay: cloud.delay,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
