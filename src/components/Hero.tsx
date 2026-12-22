
import React, { useState, useEffect, useRef } from 'react';
import AnimatedBackground from './AnimatedBackground';
import { ChevronDown } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

// Featured project for hero section
const featuredProjects = [
  {
    title: "Director's Reel",
    videoSrc: "/videos/showreel.mp4"
  }
];

const Hero = () => {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      const workSection = document.getElementById('work');
      const video = videoRef.current;
      
      if (workSection && video) {
        const workSectionTop = workSection.offsetTop;
        const scrollPosition = window.scrollY + window.innerHeight;
        
        // Pause video when work section comes into view
        if (scrollPosition >= workSectionTop) {
          video.pause();
        } else {
          video.play().catch(console.error);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatedBackground active={activeProject} projects={featuredProjects} />
      
      <section className={`${isMobile ? 'h-[100svh]' : 'h-screen'} relative`}>
        {/* Looped showreel video background */}
        <div className="absolute inset-0 z-0">
          <video 
            ref={videoRef}
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
            aria-hidden="true"
          >
            <source src="/videos/showreel.mp4" type="video/mp4" />
            {/* Fallback image */}
            <img 
              src="https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=1920&h=1080" 
              alt="Hero background" 
              className="w-full h-full object-cover"
            />
          </video>
        </div>

        {/* Clear positioning for hiring teams, preserving the showreel background. */}
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6 bg-black/60">
          <div className="max-w-4xl text-center">
            <p className="text-sm md:text-base tracking-widest uppercase text-gray-300 mb-4">Jovith Tellis · Bengaluru, India</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight">
              Creative Lead &amp; Video Editor
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-200">Social media content · Motion graphics · AI video</p>
            <p className="mt-4 max-w-xl mx-auto text-sm md:text-base text-gray-300">
              8+ years creating brand films, product explainers and digital content. Open to remote opportunities worldwide.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#work" className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-white">
                View selected work
              </a>
              <a href="#contact" className="px-6 py-3 rounded-lg border border-white/60 text-white font-medium hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white">
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center animate-bounce">
          <button 
            onClick={scrollToWork}
            className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center border border-white/30"
            aria-label="Scroll down"
          >
            <ChevronDown className="text-white/80" size={20} />
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
