"use client"

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { googleReviews } from '@/data/localSeoData';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

interface ReviewCardProps {
  review: (typeof googleReviews)[number];
  isActive?: boolean;
  onSelect?: () => void;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, isActive = false, onSelect }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      className={[
        'relative flex min-h-[290px] flex-col rounded-2xl border p-6 transition-all duration-300 sm:p-7',
        isActive
          ? 'border-[#4FB3BF] bg-[#0B2D4D] text-white shadow-[0_18px_45px_rgba(15,76,129,0.16)] md:min-h-[330px]'
          : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:-translate-y-1 hover:border-[#4FB3BF]/60 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800',
      ].join(' ')}
      onClick={onSelect}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={onSelect ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect();
        }
      } : undefined}
    >
      {isActive ? (
        <Quote className="mb-5 h-8 w-8 text-[#4FB3BF]" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <div className="mb-5 flex gap-1 text-amber-400" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      )}

      <p className={[
        'flex-1 leading-relaxed',
        isActive ? 'text-lg font-medium text-white sm:text-xl' : 'text-sm text-slate-600 dark:text-slate-300',
      ].join(' ')}>
        "{review.text}"
      </p>

      {isActive && (
        <div className="mt-5 flex gap-1 text-amber-400" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      )}

      <div className={[
        'mt-5 flex items-center gap-3 border-t pt-5',
        isActive ? 'border-white/10' : 'border-slate-100 dark:border-slate-700',
      ].join(' ')}>
        {imageFailed ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F4FF] text-sm font-bold text-[#0F4C81]" aria-hidden="true">
            {initials(review.author)}
          </span>
        ) : (
          <img
            src={review.avatar}
            alt=""
            className="h-11 w-11 rounded-full object-cover"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
        <div className="min-w-0">
          <h3 className={[
            'truncate text-sm font-bold capitalize',
            isActive ? 'text-white' : 'text-slate-800 dark:text-white',
          ].join(' ')}>
            {review.author}
          </h3>
          <p className={[
            'mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em]',
            isActive ? 'text-[#79CED4]' : 'text-slate-400',
          ].join(' ')}>
            Verified Google review
          </p>
        </div>
      </div>
    </article>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const previousIndex = (activeIndex - 1 + googleReviews.length) % googleReviews.length;
  const nextIndex = (activeIndex + 1) % googleReviews.length;

  const move = (step: number) => {
    setActiveIndex((current) => (current + step + googleReviews.length) % googleReviews.length);
  };

  return (
    <div className="w-full">
      <div
        className="grid items-stretch gap-5 md:grid-cols-[0.85fr_1.3fr_0.85fr]"
        role="group"
        aria-live="polite"
        aria-label={`Patient review ${activeIndex + 1} of ${googleReviews.length}`}
      >
        <div className="hidden md:block">
          <ReviewCard
            review={googleReviews[previousIndex]}
            onSelect={() => setActiveIndex(previousIndex)}
          />
        </div>

        <div key={activeIndex}>
          <ReviewCard review={googleReviews[activeIndex]} isActive />
        </div>

        <div className="hidden md:block">
          <ReviewCard
            review={googleReviews[nextIndex]}
            onSelect={() => setActiveIndex(nextIndex)}
          />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => move(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4FB3BF] hover:text-[#0F4C81] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4FB3BF] focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2" role="group" aria-label="Choose testimonial">
          {googleReviews.map((review, index) => (
            <button
              type="button"
              key={review.id}
              onClick={() => setActiveIndex(index)}
              className={[
                'h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4FB3BF] focus-visible:ring-offset-2',
                index === activeIndex
                  ? 'w-7 bg-[#0F4C81] dark:bg-[#4FB3BF]'
                  : 'w-2.5 bg-slate-300 hover:bg-[#4FB3BF] dark:bg-slate-600',
              ].join(' ')}
              aria-label={`Go to review ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => move(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4FB3BF] hover:text-[#0F4C81] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4FB3BF] focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
