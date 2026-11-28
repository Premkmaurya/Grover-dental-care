import React, { useState } from 'react';
import { HelpCircle, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Accordion from '../components/Accordion';
import SharedCTA from '../components/SharedCTA';
import ScrollReveal from '../components/ScrollReveal';

interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'insurance' | 'treatment';
}

const faqs: FAQItem[] = [
  {
    question: 'Is dental treatment painful?',
    answer: 'Not at all. We utilize modern rotary endodontic equipment and effective local anesthesia to ensure all procedures, including single-sitting root canals and tooth extractions, are completely comfortable and virtually pain-free.',
    category: 'general'
  },
  {
    question: 'Do you accept dental insurance and digital payments?',
    answer: 'Yes, we provide itemized receipts and paperwork for health and dental insurance claims, and we accept all major payment modes including UPI, QR codes, credit/debit cards, and cash.',
    category: 'insurance'
  },
  {
    question: 'How long does a procedure take?',
    answer: 'It depends on the treatment. Routine ultrasonic teeth cleaning takes about 30 to 45 minutes. Root canal treatment can often be completed in a single or multiple sittings, while dental crowns typically take 2 visits.',
    category: 'treatment'
  },
  {
    question: 'How do I schedule a consultation?',
    answer: 'You can easily book online through our website appointment form or call our clinic desk directly at +91 99199 74709. Walk-ins are also welcome during clinic hours.',
    category: 'general'
  },
  {
    question: 'Do you provide emergency dental care?',
    answer: 'Yes, we provide priority attention for patients experiencing acute tooth pain, trauma, swelling, or broken dental work. Please call our helpline at +91 99199 74709 directly.',
    category: 'general'
  },
  {
    question: 'What are your clinic timings?',
    answer: 'Our clinic in Naka Hindola is open Monday through Friday from 10:00 AM to 2:00 PM and 5:00 PM to 9:00 PM, and Saturday and Sunday from 1:00 PM to 7:00 PM.',
    category: 'general'
  },
  {
    question: 'What is the recovery time for a dental implant?',
    answer: 'The implant placement is performed gently under local anesthesia. Initial gum healing occurs within 5-7 days, followed by integration with the jawbone before attaching the permanent zirconia or ceramic crown.',
    category: 'treatment'
  }
];

export const FAQ: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'general' | 'insurance' | 'treatment'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter(item => {
    const matchesCategory = filter === 'all' || item.category === filter;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': filteredFaqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
  const categories: { label: string; value: typeof filter }[] = [
    { label: 'All Questions', value: 'all' },
    { label: 'General & Hours', value: 'general' },
    { label: 'Insurance & Costs', value: 'insurance' },
    { label: 'Dental Procedures', value: 'treatment' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28">
      <SEO 
        title="Patient FAQ & Care Guide | Dr Grover's Dental Care Lucknow"
        description="Find answers to common dental questions about root canals, implants, cleaning, timings, and procedures at Dr Grover's Dental Care in Lucknow."
        schemas={[schema]}
      />

      <div className="max-w-4xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E8F4FF] dark:bg-[#0F4C81]/30 text-sm font-semibold text-[#0F4C81] dark:text-[#4FB3BF]">
            <HelpCircle className="w-4 h-4" /> Patient Helpdesk
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Have questions about root canals, dental implants, aligners, or clinic timings? Review our patient answers below or search your query.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search questions (e.g. pain, insurance)..."
            aria-label="Search frequently asked questions"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] dark:focus:ring-[#4FB3BF] transition-all text-sm dark:text-white"
          />
          <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        </div>

        {/* Filter Categories */}
        <div className="flex justify-center gap-2 md:gap-4 mb-10 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                filter === tab.value
                  ? 'bg-[#0F4C81] text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/50 dark:border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <ScrollReveal>
          {filteredFaqs.length > 0 ? (
            <Accordion items={filteredFaqs} />
          ) : (
            <div className="text-center py-12 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
              <p className="text-slate-500 dark:text-slate-400 font-semibold">No questions matched your search term.</p>
              <button 
                onClick={() => { setSearchQuery(''); setFilter('all'); }}
                className="mt-4 text-[#0F4C81] dark:text-[#4FB3BF] text-sm font-bold"
              >
                Clear Search & Filters
              </button>
            </div>
          )}
        </ScrollReveal>

      </div>

      <SharedCTA />
    </div>
  );
};
export default FAQ;
