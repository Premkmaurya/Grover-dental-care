"use client"

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    testimonial: "The procedure was very well explained by the doctors before proceeding. Very professional and hygienic clinic. A good experience overall. Would highly recommend visit to such experts with great experience.",
    by: "SAARTHIi Skills and talents",
    imgSrc: "https://lh3.googleusercontent.com/a/ACg8ocL3DQX0_LdBEwRgw7_nyag-CbsZoCn3zsT9f5IqIubZlD5Dyg=w72-h72-p-rp-mo-br100"
  },
  {
    tempId: 1,
    testimonial: "I got my treatment done for missing teeth.  Good treatment and affordable.  Best dental clinic in lucknow.",
    by: "Nihal Siddiqui",
    imgSrc: "https://lh3.googleusercontent.com/a/ACg8ocKBMj4PPryZwb93YAVyYq0m-m-dBl9ClBiq9ZEtjvpssaHmIQ=w72-h72-p-rp-mo-br100"
  },
  {
    tempId: 2,
    testimonial: "Sir dr. Rohit ji and dr. Shivanjali mam provide excellent traetment, and i feel much better.",
    by: "Jay Sons, Verified Google Review",
    imgSrc: "https://lh3.googleusercontent.com/a/ACg8ocL8PRM2paPtfuR-dnUVRMKNl_aIc9UJYsVg-RlyY1ZvBsaCvLU=s120-c-rp-mo-br100"
  },
  {
    tempId: 3,
    testimonial: "Best dental treatment,patient since 10 yrs",
    by: "ritesh sawhney, Verified Google Review",
    imgSrc: "https://lh3.googleusercontent.com/a-/ALV-UjW6QI_8SjfEFgpPTlIW5vww-0SZwfWE_--33z_Nkib2o1Expq0=s120-c-rp-mo-br100"
  },
  {
    tempId: 4,
    testimonial: "Good and veri  dental clinic and dr. So veri nice",
    by: "Muskan Rathour, Verified Google Review",
    imgSrc: "https://lh3.googleusercontent.com/a/ACg8ocKP2QAcOx0GemN08E6VDosWUyL4_lRpUM5o83GyM9xpzyqjNA=s120-c-rp-mo-br100"
  },
  {
    tempId: 5,
    testimonial: "Excellent treatment",
    by: "BP Singh, Verified Google Review",
    imgSrc: "https://lh3.googleusercontent.com/a/ACg8ocLmICC_E8dYTBEYfAoftzhzJv9AG7tdzbU8YqvvS-r_glGZEA=s120-c-rp-mo-br100"
  }
];

interface TestimonialCardProps {
  position: number;
  testimonial: typeof testimonials[0];
  handleMove: (steps: number) => void;
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize
}) => {
  const isCenter = position === 0;
  const visibleOffset = Math.abs(position);

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border p-7 transition-all duration-500 ease-in-out select-none",
        isCenter
          ? "z-20 bg-slate-900 text-white border-[#4FB3BF] pointer-events-auto"
          : "z-10 bg-slate-950/95 text-slate-400 border-slate-800 hover:border-[#4FB3BF]/70"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize * (window.innerWidth < 640 ? 0.72 : 0.92)) * position}px)
          translateY(${isCenter ? -45 : position % 2 ? 18 : -18}px)
          rotate(${isCenter ? 0 : position % 2 ? 2 : -2}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 0px #4FB3BF" : "0px 10px 30px rgba(2, 6, 23, 0.18)",
        opacity: isCenter ? 1 : visibleOffset === 1 ? 0.82 : 0.58
      }}
    >
      <span
        className={cn(
          "absolute block origin-top-right rotate-45",
          isCenter ? "bg-[#4FB3BF]" : "bg-slate-800"
        )}
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2
        }}
      />
      <img
        src={testimonial.imgSrc}
        alt={`${testimonial.by.split(',')[0]}`}
        className="mb-5 h-12 w-12 shrink-0 rounded-full border-2 border-white/15 bg-slate-800 object-cover object-top"
        loading="lazy"
      />
      <blockquote className={cn(
        "overflow-hidden text-[15px] sm:text-lg font-medium leading-[1.45]",
        isCenter ? "text-white" : "text-slate-300",
        isCenter ? "line-clamp-[8]" : "line-clamp-[7]"
      )}>
        "{testimonial.testimonial}"
      </blockquote>
      <p className={cn(
        "absolute bottom-7 left-7 right-7 text-[11px] font-semibold leading-snug tracking-wide",
        isCenter ? "text-[#4FB3BF]" : "text-slate-500"
      )}>
        - {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(360);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleMove = (steps: number) => {
    setActiveIndex((current) =>
      (current + steps + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const updateSize = () => {
      setCardSize(window.matchMedia("(min-width: 640px)").matches ? 360 : 310);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => handleMove(1), 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="relative w-full overflow-hidden bg-transparent outline-none"
      style={{ height: cardSize + 160 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
        const distance = endX - touchStartX.current;
        if (Math.abs(distance) > 45) handleMove(distance > 0 ? -1 : 1);
        touchStartX.current = null;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") handleMove(-1);
        if (event.key === "ArrowRight") handleMove(1);
      }}
      tabIndex={0}
      role="region"
      aria-label="Patient testimonial carousel"
      aria-live="polite"
    >
      {testimonials.map((testimonial, index) => {
        let position = index - activeIndex;
        if (position > testimonials.length / 2) position -= testimonials.length;
        if (position < -testimonials.length / 2) position += testimonials.length;
        if (Math.abs(position) > 2) return null;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3 z-20">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-12 w-12 items-center justify-center text-xl transition-all duration-300 rounded-full",
            "bg-slate-950 border border-slate-800 text-slate-400 hover:bg-[#0F4C81] hover:text-white hover:border-[#0F4C81]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4FB3BF]"
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-12 w-12 items-center justify-center text-xl transition-all duration-300 rounded-full",
            "bg-slate-950 border border-slate-800 text-slate-400 hover:bg-[#0F4C81] hover:text-white hover:border-[#0F4C81]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4FB3BF]"
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
