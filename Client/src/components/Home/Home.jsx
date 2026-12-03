import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const Home = () => {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 pb-20 overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#111111]">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dynamic mouse-following gradient */}
        <div 
          className="absolute w-[800px] h-[800px] opacity-20 transition-all duration-1000 ease-out"
          style={{
            left: `${mousePosition.x * 0.5}%`,
            top: `${mousePosition.y * 0.5}%`,
            background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(168,85,247,0.3) 50%, transparent 70%)',
            filter: 'blur(120px)',
            transform: 'translate(-50%, -50%)',
          }}
        />
        
        {/* Static background blobs with enhanced effects */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/20 via-indigo-600/15 to-purple-600/20 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-purple-600/15 via-pink-600/10 to-rose-600/15 rounded-full blur-[140px]" style={{ animation: 'float 6s ease-in-out infinite' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/8 via-blue-500/8 to-indigo-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div className="section-container grid md:grid-cols-2 gap-8 md:gap-12 items-start md:items-center relative z-10">
        {/* Profile image - Shows first on mobile, second on desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.25, 0.25, 0.75] }}
          className="relative md:order-2 order-1"
        >
          <div className="w-full aspect-square max-w-sm md:max-w-xl mx-auto relative cursor-pointer group">
            {/* Multiple layered glows */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl rotate-6 opacity-0 group-hover:opacity-40 group-hover:rotate-3 transition-all duration-700 blur-2xl glow-primary" />
            <div className="absolute inset-[-3px] bg-gradient-to-br from-blue-500/60 via-purple-500/60 to-pink-500/60 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
            
            {/* Main image container */}
            <div className="absolute inset-0 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 bg-white/5 group-hover:border-white/40 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-500/10"></div>
              <img
                src="/worku-profile.png"
                alt="Worku Teshome"
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 filter brightness-110 contrast-110"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Enhanced floating badge */}
            <motion.div 
              className="absolute -bottom-4 md:-bottom-6 -right-4 md:-right-6 px-4 py-3 md:px-6 md:py-4 backdrop-blur-xl rounded-xl md:rounded-2xl shadow-2xl border border-white/20 bg-white/5 hover:border-white/40 transition-all duration-300 hover:scale-105"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
                <div>
                  <p className="text-[10px] md:text-xs font-black text-gray-400 uppercase tracking-widest">{t.home.availableFor}</p>
                  <p className="text-xs md:text-sm font-black text-white">{t.home.freelanceWork}</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500/20 rounded-full blur-sm animate-pulse"></div>
            <div className="absolute -bottom-2 -left-6 w-4 h-4 bg-purple-500/30 rounded-full blur-sm animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute -top-2 -right-8 w-6 h-6 bg-indigo-500/25 rounded-full blur-sm animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
        </motion.div>

        {/* Text content - Shows second on mobile, first on desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="md:order-1 order-2"
        >
          {/* Enhanced Section pill */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-3 mb-8"
          >
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '3rem' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-blue-400 font-black tracking-[0.2em] text-xs uppercase relative">
              Home
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-blue-400 to-transparent"></span>
            </span>
          </motion.div>

          {/* Enhanced Welcome badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5 mb-8 group hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/10 hover:border-white/20"
          >
            <motion.span 
              className="text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              👋
            </motion.span>
            <span className="text-sm font-bold text-gray-200 tracking-wide group-hover:text-white transition-colors">
              {t.home.welcome}
            </span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]"></div>
          </motion.div>

          {/* About Me Introduction */}
          <motion.div 
            variants={itemVariants}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight">
              {t.home.greeting} <span className="text-gradient-primary">{t.home.name}</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl">
              {t.home.intro}
            </p>
          </motion.div>

          {/* Enhanced Headline with staggered animation */}
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] mb-6 tracking-tight">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {t.home.headline1}
              </motion.span>
              <br />
              <motion.span
                className="text-gradient-primary text-shimmer inline-block"
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              >
                {t.home.headline2}
              </motion.span>
            </h1>
          </motion.div>

          <motion.p 
            variants={itemVariants}
            className="text-gray-400 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl font-medium"
          >
            {t.home.tagline}
          </motion.p>

          {/* Enhanced CTA buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-6"
          >
            <motion.a
              href="#projects"
              className="relative px-10 py-5 rounded-2xl text-black font-black text-base overflow-hidden group btn-glow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white via-blue-50 to-white transition-all duration-300 group-hover:from-blue-50 group-hover:to-purple-50" />
              <span className="relative z-10 flex items-center gap-2">
                {t.home.viewWork}
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.a>
            
            <motion.a
              href="/cv.pdf"
              download="Worku_CV.pdf"
              className="px-10 py-5 backdrop-blur-xl text-white font-black text-base rounded-2xl transition-all flex items-center gap-3 group border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t.home.downloadCV}</span>
              <motion.svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </motion.svg>
            </motion.a>
          </motion.div>

          {/* Enhanced Stats row */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-10 mt-16 pt-10 border-t border-white/[0.1]"
          >
            {[
              { value: '3+', label: t.home.yearsExp, color: 'text-blue-400' },
              { value: '20+', label: t.home.projectsBuilt, color: 'text-purple-400' },
              { value: '100%', label: t.home.dedication, color: 'text-indigo-400' },
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                className="group cursor-pointer"
                whileHover={{ scale: 1.1, y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              >
                <motion.p 
                  className={`text-3xl font-black ${stat.color} group-hover:scale-110 transition-transform`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.6 + index * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1 group-hover:text-gray-400 transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
