import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

import heroImage from "@/assets/hero-mentors.jpg";
import heroVideo from "@/assets/hero-video.mp4";

export const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [imageOpacity, setImageOpacity] = useState(0);

  useEffect(() => {
    // Only load the heavy hero video on desktop, after first paint and idle.
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const saveData = (navigator as any).connection?.saveData;
    if (!isDesktop || saveData) return;

    const trigger = () => setShowVideo(true);
    if ("requestIdleCallback" in window) {
      (window as any).requestIdleCallback(trigger, { timeout: 2500 });
    } else {
      setTimeout(trigger, 1500);
    }
  }, []);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.currentTime >= 5) {
      setImageOpacity(1);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pb-16 md:pb-24 pt-24 md:pt-24 overflow-hidden bg-gradient-hero">
      {/* Background Video/Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Mentores Acelero - Lucas e Rogério"
          width={1600}
          height={900}
          loading="eager"
          {...{ fetchpriority: "high" }}
          decoding="async"
          className={`w-full h-full object-cover object-center absolute inset-0 ${
            showVideo && imageOpacity > 0 ? "animate-cinematic-reveal" : ""
          }`}
        />
        {showVideo && (
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
            disableRemotePlayback
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover object-center"
            width={1920}
            height={1080}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/85 to-primary/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-cyan-light text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5">Para micro e pequenas empresas</p>
          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-5 ">
            Estruturação Comercial<br />
            <span className="text-cyan-light">ACELERO</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-8 sm:mb-10 leading-relaxed ">
            Organize processos, prepare sua equipe e venda com mais consistência.
            Com o Método A.C.E.L.E.R.O, seu comercial deixa de depender só de você.
          </p>

          {/* CTA Button */}
          <div className="animate-fade-in-up [animation-delay:600ms]">
            <Button 
              variant="cta" 
              size="default" 
              className="text-sm sm:text-base md:text-lg px-6 py-3 sm:px-8 sm:py-4 md:px-10 h-auto"
              onClick={() => window.open('https://diagnostico.acelero.vc/', '_blank')}
            >
              Fazer diagnóstico comercial
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-14 md:mt-16 animate-fade-in-up [animation-delay:800ms]">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1.5 text-cyan-light">250+</div>
              <div className="text-xs sm:text-sm text-primary-foreground/90">Clínicas Impactadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1.5 text-cyan-light">15+</div>
              <div className="text-xs sm:text-sm text-primary-foreground/90">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1.5 text-cyan-light">7</div>
              <div className="text-xs sm:text-sm text-primary-foreground/90">Etapas do Método</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:flex">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full animate-pulse bg-cyan-light"  />
        </div>
      </div>
    </section>
  );
};
