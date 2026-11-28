import React from 'react';
import { Star, MessageSquare, Quote } from 'lucide-react';
import SEO from '../components/SEO';
import { StaggerTestimonials } from '@/components/ui/stagger-testimonials';
import SharedCTA from '../components/SharedCTA';
import ScrollReveal from '../components/ScrollReveal';
import { googleReviews } from '../data/localSeoData';

export const Testimonials: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28">
      <SEO 
        title="Patient Reviews & Testimonials | Dr Grover's Dental Care Lucknow"
        description="Read real patient reviews and testimonials for Dr Grover's Dental Care in Naka Hindola, Lucknow. 4.9-star rated clinic."
      />

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-sm font-semibold text-[#0F4C81] dark:text-[#4FB3BF]">
            <MessageSquare className="w-4 h-4" /> Patient Feedback
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight animate-fade-in">
            Stories of Smile Transformations
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Read genuine feedback from patients treated at Dr Grover's Dental Care in Lucknow for root canals, extractions, dental implants, and routine dental care.
          </p>
        </div>

        {/* Top Featured Reviews Carousel */}
        <div className="mb-24">
          <h2 className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
            Featured Transformations
          </h2>
          <ScrollReveal>
            <StaggerTestimonials />
          </ScrollReveal>
        </div>

        {/* Google Reviews Grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white">
              Google Customer Reviews
            </h2>
            <p className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">
              Verified 5-Star Ratings
            </p>
            <div className="mt-4">
              <a 
                href="https://maps.app.goo.gl/rYuJWrgQvEDWCTYP7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all text-xs font-bold text-[#0F4C81] dark:text-[#4FB3BF] group"
              >
                <span className="text-amber-500 font-extrabold">4.9 ★</span>
                <span>Based on 103+ Google Reviews</span>
                <span className="text-slate-400 group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {googleReviews.map((rev) => (
              <ScrollReveal key={rev.id}>
                <div className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow-md h-full flex flex-col justify-between hover:translate-y-[-4px] transition-all duration-300">
                  <div className="space-y-4">
                    {/* Star Rating */}
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <Quote className="w-8 h-8 text-[#4FB3BF]/20" />
                    
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                      "{rev.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/40">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">{rev.author}</h3>
                      <p className="text-[10px] text-slate-400 font-semibold">{rev.date} &bull; Verified Google Patient</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>

      <SharedCTA />
    </div>
  );
};
export default Testimonials;
