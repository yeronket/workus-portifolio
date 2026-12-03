import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact,
  FaNodeJs, FaGitAlt, FaFigma,
  FaPython
} from 'react-icons/fa';
import { 
  SiTypescript, SiTailwindcss, SiMongodb, 
  SiExpress, SiMysql
} from 'react-icons/si';

const SKILLS = [
  { name: 'HTML5', icon: FaHtml5, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]', level: 95 },
  { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]', level: 90 },
  { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20', glow: 'group-hover:shadow-[0_0_25px_rgba(250,204,21,0.4)]', level: 92 },
  { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]', level: 85 },
  { name: 'React.js', icon: FaReact, color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20', glow: 'group-hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]', level: 93 },
  { name: 'Node.js', icon: FaNodeJs, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]', level: 88 },
  { name: 'Python', icon: FaPython, color: 'text-blue-300', bg: 'bg-blue-300/10', border: 'border-blue-300/20', glow: 'group-hover:shadow-[0_0_25px_rgba(147,197,253,0.4)]', level: 82 },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]', level: 80 },
  { name: 'MySQL', icon: SiMysql, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]', level: 85 },
  { name: 'Express.js', icon: SiExpress, color: 'text-gray-300', bg: 'bg-gray-300/10', border: 'border-gray-300/20', glow: 'group-hover:shadow-[0_0_25px_rgba(209,213,219,0.4)]', level: 87 },
  { name: 'TailwindCSS', icon: SiTailwindcss, color: 'text-teal-400', bg: 'bg-teal-400/10', border: 'border-teal-400/20', glow: 'group-hover:shadow-[0_0_25px_rgba(45,212,191,0.4)]', level: 95 },
  { name: 'Git', icon: FaGitAlt, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', glow: 'group-hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]', level: 89 },
  { name: 'Figma', icon: FaFigma, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20', glow: 'group-hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]', level: 85 },
];

const CATEGORIES = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'TailwindCSS'],
    color: 'from-blue-500 to-cyan-400',
    icon: '🎨'
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'MongoDB', 'MySQL'],
    color: 'from-green-500 to-emerald-400',
    icon: '⚡'
  },
  {
    title: 'Tools & Design',
    skills: ['Git', 'Figma'],
    color: 'from-purple-500 to-pink-400',
    icon: '🛠️'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.06,
      delayChildren: 0.2 
    } 
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.8 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.25, 0.25, 0.75] 
    } 
  },
};

const categoryVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 0.8,
      ease: [0.25, 0.25, 0.25, 0.75] 
    } 
  },
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section ref={ref} id="skills" className="section-padding bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#111111] relative overflow-hidden">
      {/* Enhanced background glows */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-600/15 via-blue-600/10 to-transparent rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/5 via-blue-500/8 to-purple-500/5 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="section-container relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center section-header-spacing"
        >
          {/* Section pill with enhanced animation */}
          <motion.div 
            className="flex items-center justify-center gap-3 mb-8"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '3rem' } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-purple-400 font-black tracking-[0.2em] text-xs uppercase relative">
              Skills & Technologies
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-purple-400 to-transparent"></span>
            </span>
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-l from-purple-500 via-pink-500 to-rose-500 rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '3rem' } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Core{' '}
            <span className="text-gradient-primary">
              Technologies
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-gray-400 text-base md:text-lg lg:text-xl font-medium max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Building modern, scalable, and high-performance applications with the tools and frameworks I trust most.
          </motion.p>
        </motion.div>

        {/* Enhanced Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-10 lg:gap-12 mb-28 md:mb-32"
        >
          {SKILLS.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.08, 
                y: -8,
                rotateY: 10,
                rotateX: 5,
              }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setHoveredSkill(skill.name)}
              onHoverEnd={() => setHoveredSkill(null)}
              className={`group relative flex flex-col items-center justify-center p-8 md:p-10 lg:p-12 rounded-2xl border ${skill.border} bg-[#0a0a0a]/80 backdrop-blur-xl shadow-xl transition-all duration-500 cursor-pointer ${skill.glow} hover:border-opacity-60`}
              style={{
                transform: hoveredSkill === skill.name ? 'perspective(1000px)' : 'none',
              }}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color.replace('text-', 'from-')}/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Skill level indicator */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className={`h-full bg-gradient-to-r ${skill.color.replace('text-', 'from-')}/80 to-white/60 rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: hoveredSkill === skill.name ? `${skill.level}%` : 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
                <span className="text-xs text-gray-400 font-bold mt-1">{skill.level}%</span>
              </div>

              {/* Icon container with enhanced effects */}
              <motion.div 
                className={`relative w-16 h-16 flex items-center justify-center rounded-2xl ${skill.bg} ${skill.color} mb-4 group-hover:scale-110 transition-all duration-300`}
                animate={{
                  rotateY: hoveredSkill === skill.name ? [0, 360] : 0,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                }}
              >
                <skill.icon size={32} className="relative z-10" />
                
                {/* Floating particles around icon */}
                {hoveredSkill === skill.name && (
                  <>
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`absolute w-1 h-1 ${skill.bg} rounded-full`}
                        initial={{ 
                          x: 0, 
                          y: 0, 
                          opacity: 0, 
                          scale: 0 
                        }}
                        animate={{
                          x: (Math.random() - 0.5) * 60,
                          y: (Math.random() - 0.5) * 60,
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.2,
                          repeat: Infinity,
                          repeatDelay: 1,
                        }}
                      />
                    ))}
                  </>
                )}
              </motion.div>

              {/* Skill name */}
              <motion.p 
                className="text-sm font-black text-gray-400 group-hover:text-white transition-colors text-center tracking-wide relative z-10"
                animate={{
                  scale: hoveredSkill === skill.name ? 1.05 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {skill.name}
              </motion.p>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid md:grid-cols-3 grid-gap-standard"
        >
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 1 + index * 0.2 }}
              className="card-base card-hover group relative shadow-card"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <motion.span 
                    className="text-3xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    {category.icon}
                  </motion.span>
                  <h3 className={`text-xl font-black text-transparent bg-clip-text bg-gradient-to-r ${category.color}`}>
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-2">
                  {category.skills.map((skillName, skillIndex) => {
                    const skill = SKILLS.find(s => s.name === skillName);
                    return (
                      <motion.div
                        key={skillName}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 1.2 + index * 0.2 + skillIndex * 0.1 }}
                        className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                      >
                        <div className={`w-2 h-2 rounded-full ${skill?.color.replace('text-', 'bg-')}`} />
                        <span className="text-sm font-medium">{skillName}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
