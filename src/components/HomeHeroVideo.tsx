"use client";

import { useEffect, useRef, useState } from "react";

export function HomeHeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const mobile = window.matchMedia("(max-width: 47.99rem)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function selectVideo(autoPlay: boolean) {
      const variant = mobile.matches ? "mobile" : "desktop";
      video.poster = `/images/home-${variant}.webp`;
      video.src = `/videos/home-${variant}.mp4`;
      if (autoPlay) void video.play().catch(() => {});
    }
    const resize = () => selectVideo(!video.paused);
    const applyPreference = () => {
      if (reducedMotion.matches) video.pause();
      else void video.play().catch(() => {});
    };
    selectVideo(!reducedMotion.matches);
    mobile.addEventListener("change", resize);
    reducedMotion.addEventListener("change", applyPreference);
    return () => {
      mobile.removeEventListener("change", resize);
      reducedMotion.removeEventListener("change", applyPreference);
    };
  }, []);

  function togglePlayback() {
    const video = ref.current!;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  return <>
    <video className="home-hero__video" ref={ref} muted loop playsInline preload="none"
      aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button className="home-hero__playback" type="button" onClick={togglePlayback}
      aria-label={playing ? "Pause background video" : "Play background video"}>
      <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
    </button>
  </>;
}
