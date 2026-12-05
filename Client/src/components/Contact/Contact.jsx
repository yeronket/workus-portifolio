import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiSend, FiMapPin, FiMail, FiMessageSquare, FiCalendar } from 'react-icons/fi';
import { FaTelegram, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const { t } = useLanguage();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again or email me directly.');
      console.error('Error:', error);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  return (
    <section ref={ref} id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]">
      {/* Enhanced background effects */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-600/10 via-purple-600/6 to-transparent rounded-full blur-[160px] -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-600/8 via-pink-600/5 to-transparent rounded-full blur-[140px] -z-10" style={{ animationDelay: '2s' }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="section-container relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center section-header-spacing"
        >
          <motion.div 
            className="flex items-center justify-center gap-3 mb-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '3rem' } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-blue-400 font-black tracking-[0.2em] text-xs uppercase relative">
              {t.contact.sectionTitle}
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-blue-400 to-transparent"></span>
            </span>
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-l from-blue-500 via-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '3rem' } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {t.contact.heading}{' '}
            <span className="text-gradient-primary">{t.contact.headingGradient}</span>
          </motion.h2>
          
          <motion.p 
            className="text-gray-400 text-base md:text-lg lg:text-xl font-medium max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t.contact.description}
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 grid-gap-standard items-start"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Left: Contact Info */}
          <motion.div variants={itemVariants} className="space-y-10 md:space-y-12">
            {/* Contact Methods */}
            <div className="space-y-6">
              {[
                { icon: FiMail, label: t.contact.labels.email, value: 'workuteshome01@gmail.com', href: 'mailto:workuteshome01@gmail.com', color: 'text-blue-400' },
                { icon: FaTelegram, label: t.contact.labels.telegram, value: '@YERONKET2', href: 'https://t.me/YERONKET2', color: 'text-cyan-400' },
                { icon: FaWhatsapp, label: t.contact.labels.whatsapp, value: '+251967895481', href: 'https://wa.me/0967895481', color: 'text-green-400' },
                { icon: FiMapPin, label: t.contact.labels.location, value: 'Ethiopia', href: null, color: 'text-purple-400' },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <motion.div 
                  key={label} 
                  className="card-base card-hover group flex items-center gap-5 shadow-card"
                  whileHover={{ y: -5 }}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center ${color} shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={`text-base font-bold text-white hover:${color} transition-colors`}>
                        {value}
                      </a>
                    ) : (
                      <p className="text-base font-bold text-white">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <p className="text-xs font-black text-gray-500 uppercase tracking-widest px-2">{t.contact.quickContact}</p>
              <div className="grid grid-cols-2 gap-4">
                <motion.a
                  href="mailto:workuteshome01@gmail.com?subject=Project Inquiry&body=Hi Worku,%0D%0A%0D%0AI'd like to discuss a project with you.%0D%0A%0D%0ABest regards"
                  className="btn-secondary flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiMail size={18} />
                  <span>{t.contact.sendEmail}</span>
                </motion.a>
                <motion.a
                  href="/cv.pdf"
                  download="Worku_CV.pdf"
                  className="btn-secondary flex items-center justify-center gap-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiCalendar size={18} />
                  <span>{t.contact.downloadCV}</span>
                </motion.a>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-6 px-2">{t.contact.connectWith}</p>
              <div className="flex items-center gap-4">
                {[
                  { Icon: FiGithub, href: 'https://github.com/yeronket', label: 'GitHub' },
                  { Icon: FiLinkedin, href: '#', label: 'LinkedIn' },
                  { Icon: FiTwitter, href: '#', label: 'Twitter' },
                ].map(({ Icon, href, label }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-2xl glass backdrop-blur-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all group"
                    whileHover={{ scale: 1.1, y: -3, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={label}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Enhanced Contact Form */}
          <motion.div variants={itemVariants}>
            <motion.form
              onSubmit={handleSubmit}
              className="card-base card-hover shadow-card space-y-10 md:space-y-12"
              whileHover={{ scale: 1.01 }}
            >
              {/* Form header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black text-white mb-2">{t.contact.formHeading}</h3>
                <p className="text-gray-400 text-sm">{t.contact.formSubtitle}</p>
              </div>

              <div className="space-y-8 md:space-y-10">
                {/* Name field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <label htmlFor="name" className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-3">
                    {t.contact.name} {t.contact.required}
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-base"
                    placeholder={t.contact.namePlaceholder}
                  />
                </motion.div>

                {/* Email field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  <label htmlFor="email" className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-3">
                    {t.contact.email} {t.contact.required}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-base"
                    placeholder={t.contact.emailPlaceholder}
                  />
                </motion.div>

                {/* Message field */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.0 }}
                >
                  <label htmlFor="message" className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-3">
                    {t.contact.message} {t.contact.required}
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="input-base resize-none"
                    placeholder={t.contact.messagePlaceholder}
                  />
                </motion.div>
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <motion.div 
                  className="p-5 bg-green-500/10 border border-green-500/30 text-green-400 rounded-2xl text-base font-bold flex items-center gap-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <FiMessageSquare size={20} />
                  <span>{t.contact.successMessage}</span>
                </motion.div>
              )}
              
              {status === 'error' && (
                <motion.div 
                  className="p-5 bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl text-base font-bold"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {errorMessage || t.contact.errorMessage}
                </motion.div>
              )}

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                className="w-full relative py-5 rounded-2xl text-base font-black text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                whileHover={{ scale: status === 'loading' ? 1 : 1.02, y: status === 'loading' ? 0 : -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-3">
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      {t.contact.sendMessage}
                      <motion.div
                        animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <FiSend size={18} />
                      </motion.div>
                    </>
                  )}
                </span>
              </motion.button>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
