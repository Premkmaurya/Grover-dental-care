import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, Image as ImageIcon } from 'lucide-react';
import SEO from '../components/SEO';

import clinic1 from '../assets/images/clinic_1.webp';
import clinic1Small from '../assets/images/clinic_1-640.webp';
import clinic2 from '../assets/images/clinic_2.webp';
import clinic3 from '../assets/images/clinic_3.webp';
import clinic4 from '../assets/images/clinic_4.webp';
import doctor1 from '../assets/images/doctor_1.webp';
import doctor2 from '../assets/images/doctor_2.webp';

interface GalleryItem {
  id: number;
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  category: 'clinic' | 'tech' | 'team';
  title: string;
  desc: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, src: clinic1, srcSet: `${clinic1Small} 640w, ${clinic1} 1200w`, width: 1200, height: 2134, category: 'clinic', title: "Dr Grover's Clinic Operatory", desc: 'Modern dental operatory equipped with advanced rotary endodontic tools.' },
  { id: 2, src: clinic2, width: 1200, height: 1599, category: 'tech', title: 'Advanced Treatment Chair', desc: 'Ergonomic patient dental chair with precision lighting and sterile setup.' },
  { id: 3, src: clinic3, width: 960, height: 1280, category: 'clinic', title: 'Clinical Care Facility', desc: 'Comfortable, hygienic clinical environment in Naka Hindola, Lucknow.' },
  { id: 4, src: clinic4, width: 960, height: 1280, category: 'tech', title: 'Diagnostic & Operatory Setup', desc: 'Modern tools for pain-free root canals and restorative procedures.' },
  { id: 5, src: doctor1, width: 1024, height: 1024, category: 'team', title: 'Dr. Rohit Grover', desc: 'Senior Dental Surgeon with over 20 years of clinical practice.' },
  { id: 6, src: doctor2, width: 1024, height: 1024, category: 'team', title: 'Dr. Shivanjali', desc: 'Consultant Dental Surgeon providing gentle, empathetic patient care.' },
];

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'clinic' | 'tech' | 'team'>('all');
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedImg) {
      activeTriggerRef.current?.focus();
      return;
    }

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImg(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedImg]);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);
  const categories: { label: string; value: typeof filter }[] = [
    { label: 'All Photos', value: 'all' },
    { label: 'Clinic Tour', value: 'clinic' },
    { label: 'Modern Equipment', value: 'tech' },
    { label: 'Dental Team', value: 'team' },
  ];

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
          {categories.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              aria-pressed={filter === tab.value}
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
              >
                {/* Photo */}
                <img 
                  src={item.src} 
                  srcSet={item.srcSet}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  alt={item.title} 
                  width={item.width}
                  height={item.height}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />

                <button
                  type="button"
                  className="absolute inset-0 z-10 cursor-pointer"
                  onClick={(event) => {
                    activeTriggerRef.current = event.currentTarget;
                    setSelectedImg(item);
                  }}
                  aria-label={`View ${item.title}`}
                  aria-haspopup="dialog"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-2 self-end">
                    <Eye className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-bold text-[#4FB3BF] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h2 className="text-white font-bold text-base mt-0.5">
                    {item.title}
                  </h2>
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
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-modal-title"
            >
              <div 
                ref={modalRef}
                className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedImg(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Large Preview */}
                <div className="aspect-[16/10] bg-black">
                  <img 
                    src={selectedImg.src} 
                    alt={selectedImg.title} 
                    width={selectedImg.width}
                    height={selectedImg.height}
                    className="w-full h-full object-contain"
                    decoding="async"
                  />
                </div>

                {/* Details Footer */}
                <div className="p-6 md:p-8 bg-slate-900 flex justify-between items-center border-t border-slate-800">
                  <div>
                    <span className="text-[10px] font-bold text-[#4FB3BF] uppercase tracking-wider">
                      {selectedImg.category}
                    </span>
                    <h2 id="gallery-modal-title" className="text-xl font-bold text-white mt-1">
                      {selectedImg.title}
                    </h2>
                    <p className="text-slate-400 text-xs mt-1 max-w-xl">
                      {selectedImg.desc}
                    </p>
                  </div>

                  <button
                    type="button"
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
