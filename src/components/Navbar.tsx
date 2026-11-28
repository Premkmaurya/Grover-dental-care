import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import clinicLogo from '../assets/logo.png';
import { useBooking } from '../context/BookingContext';
import { useTheme } from '../context/ThemeContext';
import StaggeredMenu from './StaggeredMenu';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { openBooking } = useBooking();
  const { theme } = useTheme();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Dentists', path: '/doctors' },
    { label: 'Blog', path: '/blog' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ];

  const mobileItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
    { label: 'Services', ariaLabel: 'View our services', link: '/services' },
    { label: 'Dentists', ariaLabel: 'View our specialists', link: '/doctors' },
    { label: 'Blog', ariaLabel: 'Read our blog', link: '/blog' },
    { label: 'Testimonials', ariaLabel: 'See patient reviews', link: '/testimonials' },
    { label: 'Gallery', ariaLabel: 'Tour our clinic', link: '/gallery' },
    { label: 'FAQ', ariaLabel: 'Frequently asked questions', link: '/faq' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' },
    { label: 'Book Appointment', ariaLabel: 'Schedule a visit', link: '#book' }
  ];


  // Track scroll position to change background transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomeAndUnscrolled = isHome && !isScrolled;
  const menuBtnColor = isHomeAndUnscrolled ? '#ffffff' : (theme === 'dark' ? '#ffffff' : '#0f172a');
  const openMenuBtnColor = theme === 'dark' ? '#ffffff' : '#0f172a';

  return (
    <>
      {/* Desktop Navbar */}
      <nav 
        className={`hidden xl:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-navbar py-3 2xl:py-4 shadow-sm border-b border-slate-200/20 dark:border-slate-800/30' 
            : 'bg-transparent py-5 2xl:py-6'
        }`}
      >
        <div className="max-w-[1440px] 2xl:max-w-[1560px] mx-auto px-6 2xl:px-10 flex items-center justify-between gap-4 2xl:gap-8">
          
          {/* Brand Logo Link */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="w-10 h-10 2xl:w-11 2xl:h-11 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm group-hover:scale-105 transition-transform duration-300 overflow-hidden border border-slate-200/40 shrink-0">
              <img src={clinicLogo} alt="Dr Grover's Dental Care Logo" className="w-full h-full object-contain rounded-full" />
            </div>
            <span className={`text-base 2xl:text-xl font-extrabold tracking-tight transition-colors whitespace-nowrap ${
              isHomeAndUnscrolled 
                ? 'text-white group-hover:text-[#4FB3BF]' 
                : 'text-slate-900 dark:text-white group-hover:text-[#0F4C81] dark:group-hover:text-[#4FB3BF]'
            }`}>
              Dr Grover's Dental Care
            </span>
          </Link>

          {/* Desktop Menu Items */}
          <div className="hidden xl:flex items-center gap-1 2xl:gap-3">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => 
                  `text-[13px] 2xl:text-[14.5px] font-bold tracking-wide transition-colors duration-200 relative group py-2 px-2 2xl:px-2.5 uppercase whitespace-nowrap ${
                    isActive 
                      ? (isHomeAndUnscrolled ? 'text-[#4FB3BF]' : 'text-[#0F4C81] dark:text-[#4FB3BF]')
                      : (isHomeAndUnscrolled ? 'text-slate-200 hover:text-[#4FB3BF]' : 'text-slate-700 dark:text-slate-300 hover:text-[#0F4C81] dark:hover:text-[#4FB3BF]')
                  }`
                }
              >
                {item.label}
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#4FB3BF] scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
              </NavLink>
            ))}
          </div>

          {/* Action Controls */}
          <div className="hidden xl:flex items-center shrink-0">
            <button
              onClick={() => openBooking()}
              className="px-5 2xl:px-7 py-2.5 2xl:py-3 rounded-full bg-[#0F4C81] text-white text-xs 2xl:text-sm font-bold uppercase tracking-wider hover:bg-[#0B3A63] hover:shadow-lg hover:shadow-[#0F4C81]/25 transition-all duration-300 transform active:scale-95 border border-white/10 shrink-0 whitespace-nowrap"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navbar with StaggeredMenu */}
      <div className="xl:hidden">
        <StaggeredMenu
          position="right"
          isFixed={true}
          items={mobileItems}
          displayItemNumbering={true}
          menuButtonColor={menuBtnColor}
          openMenuButtonColor={openMenuBtnColor}
          changeMenuColorOnOpen={true}
          colors={['#0F4C81', '#4FB3BF']}
          accentColor="#4FB3BF"
          openBooking={openBooking}
        />
      </div>
    </>
  );
};
export default Navbar;
