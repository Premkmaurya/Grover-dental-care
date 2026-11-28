"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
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

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out select-none",
        isCenter 
          ? "z-10 bg-slate-900 text-white border-[#4FB3BF]" 
          : "z-0 bg-slate-950/90 text-slate-400 border-slate-800 hover:border-[#4FB3BF]/50"
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 0px #4FB3BF" : "0px 0px 0px 0px transparent"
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
        className="mb-6 h-14 w-12 bg-slate-800 object-cover object-top rounded-sm"
        style={{
          boxShadow: "3px 3px 0px #0f172a"
        }}
      />
      <h3 className={cn(
        "text-base sm:text-lg font-medium leading-snug",
        isCenter ? "text-white" : "text-slate-300"
      )}>
        "{testimonial.testimonial}"
      </h3>
      <p className={cn(
        "absolute bottom-8 left-8 right-8 mt-2 text-xs font-semibold tracking-wide uppercase",
        isCenter ? "text-[#4FB3BF]" : "text-slate-500"
      )}>
        - {testimonial.by}
      </p>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState(testimonials);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-transparent"
      style={{ height: 600 }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position = testimonialsList.length % 2
          ? index - (testimonialsList.length + 1) / 2
          : index - testimonialsList.length / 2;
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
