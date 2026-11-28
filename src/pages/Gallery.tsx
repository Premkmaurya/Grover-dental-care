import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, Image as ImageIcon } from 'lucide-react';
import SEO from '../components/SEO';

import clinic1 from '../assets/images/clinic_1.jpg';
import clinic2 from '../assets/images/clinic_2.jpg';
import clinic3 from '../assets/images/clinic_3.jpg';
import clinic4 from '../assets/images/clinic_4.jpg';
import doctor1 from '../assets/images/doctor_1.png';
import doctor2 from '../assets/images/doctor_2.png';

interface GalleryItem {
  id: number;
  src: string;
  category: 'clinic' | 'tech' | 'team';
  title: string;
  desc: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, src: clinic1, category: 'clinic', title: "Dr Grover's Clinic Operatory", desc: 'Modern dental operatory equipped with advanced rotary endodontic tools.' },
  { id: 2, src: clinic2, category: 'tech', title: 'Advanced Treatment Chair', desc: 'Ergonomic patient dental chair with precision lighting and sterile setup.' },
  { id: 3, src: clinic3, category: 'clinic', title: 'Clinical Care Facility', desc: 'Comfortable, hygienic clinical environment in Naka Hindola, Lucknow.' },
  { id: 4, src: clinic4, category: 'tech', title: 'Diagnostic & Operatory Setup', desc: 'Modern tools for pain-free root canals and restorative procedures.' },
  { id: 5, src: doctor1, category: 'team', title: 'Dr. Rohit Grover', desc: 'Senior Dental Surgeon with over 20 years of clinical practice.' },
  { id: 6, src: doctor2, category: 'team', title: 'Dr. Shivanjali', desc: 'Consultant Dental Surgeon providing gentle, empathetic patient care.' },
];

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'clinic' | 'tech' | 'team'>('all');
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28 pb-20">
      <SEO 
        title="Virtual Clinic Tour & Gallery | Dr Grover's Dental Care"
        description="Explore the treatment operatories, modern equipment, and clean clinical facilities at Dr Grover's Dental Care in Lucknow."
      />

      <div className="max-w-7xl mx-auto px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-sm font-semibold text-[#0F4C81] dark:text-[#4FB3BF]">
            <ImageIcon className="w-4 h-4" /> Clinic Showcase
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Dr Grover's Dental Care Gallery
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Take a virtual look inside our Lucknow clinic. Explore our modern operatories, hygienic sterilization protocols, and dedicated dental team.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12 overflow-x-auto pb-2 no-scrollbar">
          {[
            { label: 'All Photos', value: 'all' },
            { label: 'Clinic Tour', value: 'clinic' },
            { label: 'Modern Equipment', value: 'tech' },
            { label: 'Dental Team', value: 'team' },
          ].map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setFilter(tab.value as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                filter === tab.value
                  ? 'bg-[#0F4C81] text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 cursor-pointer aspect-[4/3] shadow-md"
                onClick={() => setSelectedImg(item)}
              >
                {/* Photo */}
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-2 self-end">
                    <Eye className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-bold text-[#4FB3BF] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h4 className="text-white font-bold text-base mt-0.5">
                    {item.title}
                  </h4>
                  <p className="text-slate-300 text-xs mt-1 line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[120] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
              onClick={() => setSelectedImg(null)}
            >
              <div 
                className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Large Preview */}
                <div className="aspect-[16/10] bg-black">
                  <img 
                    src={selectedImg.src} 
                    alt={selectedImg.title} 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details Footer */}
                <div className="p-6 md:p-8 bg-slate-900 flex justify-between items-center border-t border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold text-[#4FB3BF] uppercase tracking-wider">
                      {selectedImg.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      {selectedImg.title}
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 max-w-xl">
                      {selectedImg.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedImg(null)}
                    className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
export default Gallery;
