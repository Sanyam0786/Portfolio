import React from "react";

interface IPhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  slide?: React.ReactNode;
}

/**
 * Realistic modern iPhone device frame with titanium outer rim,
 * side hardware buttons, uniform black bezel, all-around rounded
 * screen, and floating Dynamic Island with camera lens detail.
 */
export default function IPhoneFrame({
  src,
  alt,
  className = "",
  slide,
}: IPhoneFrameProps): React.JSX.Element {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Left hardware buttons: Action/Mute + Volume Up + Volume Down */}
      <div
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[14%] w-[2.5px] h-[4.5%] rounded-l-sm bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-500 shadow-sm"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[22%] w-[2.5px] h-[8%] rounded-l-sm bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-500 shadow-sm"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[32%] w-[2.5px] h-[8%] rounded-l-sm bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-500 shadow-sm"
      />

      {/* Right hardware button: Side / Power */}
      <div
        aria-hidden="true"
        className="absolute -right-[2.5px] top-[24%] w-[2.5px] h-[11.5%] rounded-r-sm bg-gradient-to-b from-zinc-400 via-zinc-600 to-zinc-500 shadow-sm"
      />

      {/* Outer metallic titanium chassis */}
      <div
        className="relative rounded-[2.4rem] p-[2px] shadow-[0_0_24px_rgba(0,0,0,0.16),0_4px_12px_rgba(0,0,0,0.1)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
        style={{
          background:
            "linear-gradient(145deg, #71717a 0%, #27272a 28%, #52525b 55%, #18181b 82%, #71717a 100%)",
        }}
      >
        {/* Inner black glass bezel */}
        <div className="relative rounded-[2.28rem] bg-[#09090b] p-[6px] ring-1 ring-inset ring-white/10">
          {/* Actual rounded display */}
          <div
            className="relative w-full overflow-hidden rounded-[1.92rem] bg-black"
            style={{ aspectRatio: "9 / 19.5" }}
          >
            {/* App Screenshot */}
            {slide ?? (
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            )}

            {/* Floating Dynamic Island */}
            {/* <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[7px] left-1/2 -translate-x-1/2 z-20 flex items-center justify-end px-[5px] bg-black rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.06]"
              style={{ width: '29%', height: '13px' }}
            > */}
            {/* Subtle dull front camera lens */}
            {/* <span
                className="block w-[5.5px] h-[5.5px] rounded-full ring-1 ring-white/[0.05]"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, #273549 0%, #0f172a 50%, #030712 100%)',
                }}
              />
            </div> */}

            {/* Subtle screen edge inner highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[1.92rem] ring-1 ring-inset ring-white/[0.08]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
