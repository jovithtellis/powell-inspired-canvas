import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [wantsPlayback, setWantsPlayback] = useState(
    () => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) setWantsPlayback(false);
    };
    const handleVisibility = () => setPageVisible(!document.hidden);
    motionPreference.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibility);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      motionPreference.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;
    if (wantsPlayback && inView && pageVisible) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  }, [wantsPlayback, inView, pageVisible, hasError]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    if (isPlaying) {
      setWantsPlayback(false);
      video.pause();
    } else {
      setWantsPlayback(true);
      video.play().catch(() => {
        setWantsPlayback(false);
        setIsPlaying(false);
      });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative isolate min-h-[100svh] flex flex-col justify-end overflow-hidden bg-black"
      aria-label="Director's Cut"
    >
      {/* The supplied film plays silently, while the frame remains visible on smaller screens. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <video
          ref={videoRef}
          id="directors-cut-video"
          autoPlay={wantsPlayback && inView && pageVisible}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/showreel-poster.jpg"
          className={"w-full h-full object-contain object-[center_20%] md:object-cover md:object-center " + (hasError ? "opacity-0" : "")}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setHasError(true);
            setIsPlaying(false);
          }}
        >
          <source
            src="/videos/showreel.mp4"
            type="video/mp4"
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
            }}
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/95" />
      </div>

      <div className="absolute top-20 left-5 right-5 md:left-10 md:right-10 flex items-center justify-between gap-3">
        <p className="text-xs md:text-sm tracking-widest uppercase text-white bg-black/50 px-3 py-2 rounded">
          Director’s Cut
        </p>
        {hasError ? (
          <p role="status" className="text-xs md:text-sm text-gray-300 bg-black/60 rounded px-3 py-2">
            Reel unavailable
          </p>
        ) : (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause director's cut" : "Play director's cut"}
            aria-controls="directors-cut-video"
            className="flex items-center gap-2 text-xs md:text-sm text-white bg-black/60 hover:bg-black/80 border border-white/40 rounded-full px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        )}
      </div>

      {/* Editorial placement leaves the film legible and retains the hiring information. */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 pt-48 pb-24 md:pb-24">
        <div className="max-w-3xl text-left bg-black/20 md:bg-transparent rounded-lg [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]">
          <p className="text-sm md:text-base tracking-widest uppercase text-gray-300 mb-3">Jovith Tellis · Bengaluru, India</p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight">
            Creative Lead &amp; Video Editor
          </h1>
          <p className="mt-3 text-base md:text-xl text-gray-200">Social media content · Motion graphics · AI video</p>
          <p className="mt-3 max-w-xl text-sm md:text-base text-gray-300">
            8+ years creating brand films, product explainers and digital content. Open to remote opportunities worldwide.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 [text-shadow:none]">
            <a href="#work" className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-white">
              View selected work
            </a>
            <a href="#contact" className="px-6 py-3 rounded-lg border border-white/60 text-white font-medium hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white">
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center motion-safe:animate-bounce">
        <a
          href="#work"
          className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center border border-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          aria-label="Scroll to selected work"
        >
          <ChevronDown className="text-white/80" size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
