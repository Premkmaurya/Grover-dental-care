import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Compass } from 'lucide-react';
import { serviceAreas, insurancePartners } from '../data/localSeoData';
import clinicLogo from '../assets/logo.png';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#202A36] text-white pt-20 pb-24 md:pb-10 relative overflow-hidden border-t border-slate-800">
      
      {/* Footer Top Grid */}
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Brand & Socials Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm overflow-hidden">
              <img src={clinicLogo} alt="Dr Grover's Dental Care Logo" className="w-full h-full object-contain rounded-full" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Dr Grover's Dental Care
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Trusted dental care in Lucknow for over 20 years. Dedicated to pain-free root canal treatments, dental implants, modern orthodontics, and comfortable family dentistry.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/drgroversdentalcare?avpt=Z2h0ZzJvMnB5Nmpl" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#4FB3BF] transition-colors duration-300" 
              aria-label="Instagram"
            >
              <svg className="w-5 h-5 text-slate-300 stroke-current hover:text-white" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a 
              href="https://youtube.com/@dr.groversdentalcare" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#4FB3BF] transition-colors duration-300" 
              aria-label="YouTube"
            >
              <svg className="w-5 h-5 fill-slate-300 hover:fill-white" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-[#4FB3BF]">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { label: 'Home Page', path: '/' },
              { label: 'About Clinic', path: '/about' },
              { label: 'All Services', path: '/services' },
              { label: 'Meet the Doctors', path: '/doctors' },
              { label: 'Dental Blog', path: '/blog' },
              { label: 'Patient Testimonials', path: '/testimonials' },
              { label: 'Smile Gallery', path: '/gallery' },
              { label: 'Patient FAQ', path: '/faq' },
              { label: 'Contact Us', path: '/contact' },
              { label: 'Book Appointment', path: '/book-appointment' },
            ].map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="text-slate-300 hover:text-white transition-colors duration-200 text-sm font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Local Contact Info Column */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-[#4FB3BF]">Contact Us</h4>
          <ul className="space-y-4 text-slate-300 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#4FB3BF] flex-shrink-0 mt-0.5" />
              <span>Basement Floor, Galaxy Hotel Building, B2, Aishbagh Chauraha, Naka Hindola, Lucknow, UP 226004</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#4FB3BF]" />
              <a href="tel:+919919974709" className="hover:text-white transition-colors">
                +91 99199 74709
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#4FB3BF]" />
              <a href="mailto:info@drgroversdentalcare.com" className="hover:text-white transition-colors">
                info@drgroversdentalcare.com
              </a>
            </li>
          </ul>

          {/* Insurance & Payment Summary */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
              <ShieldCheck className="w-4 h-4 text-[#4FB3BF]" /> Payment & TPA Support
            </h5>
            <div className="flex flex-wrap gap-2">
              {insurancePartners.slice(0, 3).map((ins, idx) => (
                <span key={idx} className="text-[10px] font-bold bg-slate-800 text-slate-300 px-2 py-1 rounded">
                  {ins.name}
                </span>
              ))}
              <span className="text-[10px] font-semibold text-slate-400 self-center">
                + more
              </span>
            </div>
          </div>
        </div>

        {/* Local SEO Details & Hours */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-[#4FB3BF]">Clinic Hours</h4>
          <ul className="space-y-3 text-slate-300 text-sm mb-6">
            <li className="flex flex-col gap-0.5">
              <span className="text-xs text-slate-400">Mon - Fri:</span>
              <span className="font-semibold text-white">10:00 AM - 2:00 PM, 5:00 PM - 9:00 PM</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Saturday:</span>
              <span className="font-semibold text-white">1:00 PM - 7:00 PM</span>
            </li>
            <li className="flex justify-between items-center">
              <span>Sunday:</span>
              <span className="font-semibold text-white">1:00 PM - 7:00 PM</span>
            </li>
          </ul>

          <div className="space-y-1.5 text-xs text-slate-400 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-start gap-2">
              <Compass className="w-4 h-4 text-[#4FB3BF] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-slate-300">Service Regions:</p>
                <p className="mt-0.5 leading-relaxed">{serviceAreas.slice(0, 3).join(', ')}</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Bottom Block */}
      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-slate-800 text-center md:flex md:justify-between text-xs text-slate-400 relative z-10">
        <p>&copy; {new Date().getFullYear()} Dr Grover's Dental Care. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Patient Care Policy</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
