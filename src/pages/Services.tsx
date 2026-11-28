import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';
import SharedCTA from '../components/SharedCTA';
import { servicesData } from '../data/servicesData';

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'cosmetic' | 'preventive' | 'surgical'>('all');
  const servicesList = Object.values(servicesData);

  const getCategoryClass = (id: string) => {
    if (id === 'teeth-cleaning' || id === 'pediatric-dentistry') return 'preventive';
    if (id === 'teeth-whitening' || id === 'cosmetic-dentistry' || id === 'invisalign') return 'cosmetic';
    return 'surgical';
  };

  const filteredServices = servicesList.filter((service) => {
    if (activeCategory === 'all') return true;
    return getCategoryClass(service.id) === activeCategory;
  });
  const categories: { label: string; value: typeof activeCategory }[] = [
    { label: 'All Services', value: 'all' },
    { label: 'Preventive Care', value: 'preventive' },
    { label: 'Cosmetic Makeovers', value: 'cosmetic' },
    { label: 'Surgical Restorations', value: 'surgical' },
  ];

  const priceGuides = [
    { name: 'Teeth Cleaning & Scaling', cost: 'Consultation Based', time: '30 - 45 mins' },
    { name: 'Teeth Whitening Treatment', cost: 'Consultation Based', time: '45 - 60 mins' },
    { name: 'Zirconia & Ceramic Crowns', cost: 'Consultation Based', time: '2 visits' },
    { name: 'Clear Aligners & Orthodontics', cost: 'Consultation Based', time: 'Custom Plan' },
    { name: 'Dental Implants Restoration', cost: 'Consultation Based', time: 'Multi-stage' },
    { name: 'Painless Root Canal Therapy', cost: 'Consultation Based', time: 'Single / Multi' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28">
      <SEO 
        title="Dental Treatments & Services | Dr Grover's Dental Care Lucknow"
        description="Explore painless root canal treatments, dental implants, teeth cleaning, crowns, orthodontic aligners, and pediatric care at Dr Grover's Dental Care in Lucknow."
      />

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-sm font-semibold text-[#0F4C81] dark:text-[#4FB3BF]">
            <Sparkles className="w-4 h-4 text-[#4FB3BF]" /> Premium Treatments
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Our Dental Services
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            From routine checkups to comprehensive cosmetic makeovers, we provide clinical outcomes designed for longevity and patient comfort.
          </p>
        </div>

        {/* Filter categories tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveCategory(tab.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                activeCategory === tab.value
                  ? 'bg-[#0F4C81] text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredServices.map((service, index) => (
            <ScrollReveal 
              key={service.id} 
              direction="up" 
              delay={index * 0.1}
            >
              <div className="group bg-white dark:bg-slate-800 rounded-[32px] overflow-hidden border border-slate-200/50 dark:border-slate-800 p-8 flex flex-col justify-between h-full shadow-md hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-[#0F4C81] dark:text-[#4FB3BF] flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-[#0F4C81] dark:group-hover:text-[#4FB3BF] transition-colors leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed line-clamp-3 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                    {service.description}
                  </p>
                </div>

                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0F4C81] dark:text-[#4FB3BF] hover:text-[#0B3A63] dark:hover:text-[#E8F4FF] transition-colors mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/40 group/link"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more about {service.title}
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Transparent Price Guide */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 rounded-[32px] p-8 md:p-10 shadow-md mb-16">
          <div className="text-center max-w-lg mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white">
              Treatment Procedure Guide
            </h2>
            <p className="text-slate-400 dark:text-slate-500 text-xs font-semibold mt-1">
              Estimated procedure durations and consultation-based treatment guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {priceGuides.map((guide, idx) => (
              <div 
                key={idx}
                className="flex justify-between items-center p-5 bg-slate-50 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/40 rounded-2xl"
              >
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm">{guide.name}</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Average duration: {guide.time}</p>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-[#0F4C81] dark:text-[#4FB3BF] text-sm">{guide.cost}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center mt-6 leading-relaxed">
            * Treatment plans and estimates are provided transparently during clinical consultation following an in-person dental examination.
          </p>
        </div>

      </div>

      <SharedCTA />
    </div>
  );
};
export default Services;
