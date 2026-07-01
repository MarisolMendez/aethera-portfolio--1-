import { useEffect, useRef } from "react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4";

const FADE_DURATION = 0.5; // seconds

/**
 * Fixed full-viewport background. Rendered once at the App root so the
 * same looping video stays visible behind every section as the user
 * scrolls, instead of only living inside the hero.
 */
export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tick = () => {
      const { currentTime, duration } = video;

      if (duration && !Number.isNaN(duration)) {
        let opacity = 1;

        if (currentTime < FADE_DURATION) {
          opacity = currentTime / FADE_DURATION;
        } else if (currentTime > duration - FADE_DURATION) {
          opacity = Math.max(0, (duration - currentTime) / FADE_DURATION);
        }

        video.style.opacity = String(Math.min(1, Math.max(0, opacity)));
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      window.setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(() => {});
      }, 100);
    };

    video.addEventListener("ended", handleEnded);
    rafRef.current = requestAnimationFrame(tick);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("ended", handleEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        autoPlay
        loop={false}
        className="w-full h-full object-cover"
        style={{ opacity: 0, transition: "opacity 50ms linear" }}
      />
      {/* Softens the imagery so text/cards stay legible over it everywhere */}
      <div className="absolute inset-0 bg-white/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-transparent to-white/60" />
    </div>
  );
}
