import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiHome, FiCode, FiBriefcase, FiFolder, FiMail, FiFileText, FiGlobe, FiCheck } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

const sidebarVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.25, ease: 'easeInOut' },
  },
};

const itemVariants = {
  hidden: { x: 40, opacity: 0 },
  visible: (i) => ({
    x: 0,
    opacity: 1,
    transition: { delay: i * 0.07, type: 'spring', stiffness: 300, damping: 28 },
  }),
};

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
};

const Navbar = () => {
  const { language, changeLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]           = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'om', name: 'Afan Oromo', flag: '🇪🇹' },
    { code: 'am', name: 'አማርኛ', flag: '🇪🇹' },
  ];

  // Scroll background effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownOpen && !e.target.closest('.lang-dropdown')) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [langDropdownOpen]);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const observers = [];
    const sections = ['home', 'skills', 'experience', 'projects', 'contact'];
    sections.forEach((section) => {
      const el = document.getElementById(section);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(section); },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (section) => {
    setMenuOpen(false);
    setActiveSection(section);
  };

  return (
    <>
      {/* ── TOP NAVBAR ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-[#0a0a0a]/75 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="section-container flex justify-between items-center">

          {/* Logo - LEFT SIDE */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_14px_rgba(99,102,241,0.55)] group-hover:shadow-[0_0_22px_rgba(99,102,241,0.75)] transition-shadow">
              <span className="text-white font-black text-base">W</span>
            </div>
            <span className="text-white font-black tracking-tight text-2xl">
              Worku<span className="text-blue-400">.</span>
            </span>
          </a>

          {/* Desktop Navigation - RIGHT SIDE */}
          <div className="hidden md:flex items-center gap-1">
            <div className={`flex items-center gap-0.5 px-2 py-1.5 rounded-2xl transition-all duration-500 ${
              isScrolled ? 'bg-white/[0.05] border border-white/[0.08]' : ''
            }`}>
              {['home', 'skills', 'experience', 'projects', 'contact'].map((section) => {
                const isActive = activeSection === section;
                return (
                  <a
                    key={section}
                    href={`#${section}`}
                    onClick={() => handleNavClick(section)}
                    className="relative px-5 py-2.5 rounded-xl text-[17px] font-black tracking-wide transition-colors duration-200 group"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navPill"
                        className="absolute inset-0 rounded-xl bg-white/10 border border-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-100'
                    }`}>
                      {t.nav[section]}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="navDot"
                        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Resume */}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 px-5 py-2.5 text-[17px] font-black text-gray-400 hover:text-white border border-white/10 hover:border-white/25 rounded-xl transition-all duration-200 hover:bg-white/5"
            >
              <FiFileText size={14} />
              {t.nav.resume}
            </a>

            {/* Language Switcher */}
            <div className="ml-2 relative lang-dropdown">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-5 py-2.5 text-[17px] font-black text-gray-400 hover:text-white border border-white/10 hover:border-white/25 rounded-xl transition-all duration-200 hover:bg-white/5"
              >
                <FiGlobe size={16} />
                <span className="text-xl">{languages.find(l => l.code === language)?.flag}</span>
              </button>

              {/* Language Dropdown */}
              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-[#0d0d0d] border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm font-bold transition-all ${
                          language === lang.code
                            ? 'bg-blue-500/10 text-blue-400'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-lg">{lang.flag}</span>
                          {lang.name}
                        </span>
                        {language === lang.code && (
                          <FiCheck size={16} className="text-blue-400" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile hamburger - RIGHT SIDE */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all"
            aria-label="Open menu"
          >
            <FiMenu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* ── MOBILE SIDEBAR ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-sm"
            />

            {/* Sidebar panel */}
            <motion.aside
              key="sidebar"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-[70] w-80 flex flex-col bg-[#0d0d0d] border-l border-white/[0.08] shadow-[-20px_0_60px_rgba(0,0,0,0.7)]"
            >
              {/* Sidebar header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_14px_rgba(99,102,241,0.5)]">
                    <span className="text-white font-black text-base">W</span>
                  </div>
                  <span className="text-white font-black tracking-tight text-2xl">
                    Worku<span className="text-blue-400">.</span>
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  aria-label="Close menu"
                >
                  <FiX size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                <p className="text-[11px] font-black text-gray-600 uppercase tracking-[0.18em] px-3 mb-5">
                  {t.nav.navigation}
                </p>
                {[
                  { label: 'home', icon: FiHome, href: '#home' },
                  { label: 'skills', icon: FiCode, href: '#skills' },
                  { label: 'experience', icon: FiBriefcase, href: '#experience' },
                  { label: 'projects', icon: FiFolder, href: '#projects' },
                  { label: 'contact', icon: FiMail, href: '#contact' },
                ].map(({ label, icon: Icon, href }, i) => {
                  const isActive = activeSection === label;
                  return (
                    <motion.a
                      key={label}
                      href={href}
                      custom={i}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      onClick={() => handleNavClick(label)}
                      className={`relative flex items-center gap-3.5 px-4 py-4 rounded-xl text-[18px] font-black transition-all duration-200 group ${
                        isActive
                          ? 'text-white bg-white/[0.08] border border-white/10'
                          : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sidebarActive"
                          className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-gradient-to-b from-blue-400 to-purple-500"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className={`transition-colors ${
                        isActive ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-300'
                      }`}>
                        <Icon size={19} />
                      </span>
                      {t.nav[label] || label}
                      {isActive && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.8)]" />
                      )}
                    </motion.a>
                  );
                })}
              </nav>

              {/* Sidebar footer */}
              <div className="px-4 py-5 border-t border-white/[0.07] space-y-3">
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-4 rounded-xl text-[17px] font-black text-gray-400 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
                >
                  <FiFileText size={18} className="text-gray-500" />
                  {t.nav.downloadResume}
                </a>

                {/* Mobile Language Switcher */}
                <div className="space-y-2">
                  <p className="text-[11px] font-black text-gray-600 uppercase tracking-[0.18em] px-3">
                    Language
                  </p>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[16px] font-bold transition-all ${
                        language === lang.code
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : 'text-gray-400 hover:text-white hover:bg-white/5 border border-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{lang.flag}</span>
                        {lang.name}
                      </span>
                      {language === lang.code && (
                        <FiCheck size={16} className="text-blue-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
