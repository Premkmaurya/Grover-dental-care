import React from 'react';
import { Award, ShieldCheck, Heart, Users, MapPin, Compass } from 'lucide-react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';
import SharedCTA from '../components/SharedCTA';
import { serviceAreas, nearbyLocations } from '../data/localSeoData';

import clinicImg from '../assets/images/clinic_1.webp';
import clinicImgSmall from '../assets/images/clinic_1-640.webp';

export const About: React.FC = () => {
  const values = [
    { title: 'Clinical Experience', desc: 'Over 20+ years of dedicated clinical practice serving patients and families in Lucknow.', icon: Award },
    { title: 'Hygienic Protocols', desc: 'Strict sterilization and disinfection standards maintained across all treatment operatories.', icon: ShieldCheck },
    { title: 'Empathetic Patient Care', desc: 'Gentle, reassuring, and pain-free treatments focused on understanding the root cause.', icon: Heart },
    { title: 'Modern Materials & Tools', desc: 'Modern rotary endodontics, durable zirconia crowns, and biocompatible implant systems.', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28">
      <SEO 
        title="About Our Clinic | Dr Grover's Dental Care Lucknow"
        description="Learn about Dr Grover's Dental Care in Naka Hindola, Lucknow. Over 20 years of clinical experience in painless root canal treatments, dental implants, and family care."
      />

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-sm font-semibold text-[#0F4C81] dark:text-[#4FB3BF]">
              <Award className="w-4 h-4" /> About Dr Grover's Dental Care
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-tight">
              Over 20 Years of Trusted Dental Care in Lucknow
            </h1>
            <p className="text-lg text-[#0F4C81] dark:text-[#4FB3BF] font-semibold">
              Dedicated to patient comfort, gentle procedures, and long-lasting oral health.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              Located on the Basement Floor of the Galaxy Hotel Building at Aishbagh Chauraha, Naka Hindola, Lucknow, Dr Grover's Dental Care has served patients and families for more than two decades. We believe dental care should be gentle, transparent, and stress-free. Our doctors focus on understanding the root cause of every dental problem before recommending conservative and durable treatment options.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              From single and multi-sitting rotary root canals and biocompatible dental implants to teeth cleaning, aesthetic crowns, and orthodontic aligners, we combine modern dental equipment with hygienic protocols to deliver natural-looking and dependable results.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-[32px] overflow-hidden aspect-[4/3] shadow-xl border border-slate-200/50 dark:border-slate-800">
            <img 
              src={clinicImg} 
              srcSet={`${clinicImgSmall} 640w, ${clinicImg} 1200w`}
              sizes="(min-width: 1024px) 42vw, 100vw"
              alt="Dr Grover's Dental Care Treatment Operatory" 
              width={1200}
              height={2134}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Clinic Values */}
        <div className="mb-24">
          <div className="text-center max-w-lg mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">Our Practice Principles</h2>
            <p className="text-slate-400 dark:text-slate-500 text-xs font-semibold mt-1">
              Guidelines that define our daily patient care and clinical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                  <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 h-full shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-2xl bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-[#0F4C81] dark:text-[#4FB3BF] flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{val.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{val.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Location SEO details */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 rounded-[32px] p-8 md:p-10 shadow-md mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#4FB3BF]" /> Service Localities in Lucknow
              </h3>
              <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed">
                Conveniently accessible for patients visiting from neighborhoods across Lucknow:
              </p>
              <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                {serviceAreas.map((area, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#0F4C81] dark:text-[#4FB3BF] flex-shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#4FB3BF]" /> Prominent Landmarks
              </h3>
              <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed">
                Our clinic is centrally situated near prominent transit and city hubs:
              </p>
              <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                {nearbyLocations.map((landmark, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4FB3BF] flex-shrink-0" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>

      <SharedCTA />
    </div>
  );
};
export default About;
