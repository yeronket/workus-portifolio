import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FiExternalLink, FiGithub, FiCode, FiTrendingUp } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

const API_BASE = import.meta.env.VITE_API_URL || '';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [projects, setProjects] = useState([]);
  const { t } = useLanguage();

  // Fetch projects from database
  useEffect(() => {
    const FALLBACK_PROJECTS = [
      {
        id: 'fallback-1',
        title: t.projects.fallbackTitle,
        subtitle: t.projects.fallbackSubtitle,
        description: t.projects.fallbackDescription,
        technologies: ['React', 'Node.js', 'TailwindCSS'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop',
        featured: 0,
        stats: {},
        demo_url: '#',
        github_url: '#',
        status: 'In Development',
        category: 'Full Stack'
      }
    ];

    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/projects`);
        if (response.ok) {
          const data = await response.json();
          setProjects(data);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Use fallback projects if fetch fails
        setProjects(FALLBACK_PROJECTS);
      }
    };

    fetchProjects();
  }, [t.projects.fallbackTitle, t.projects.fallbackSubtitle, t.projects.fallbackDescription]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Production': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'Live': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'In Development': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'Beta': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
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

  const normalizeFeatured = (value) => {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value === 1;
    if (typeof value === 'string') return value === '1' || value.toLowerCase() === 'true';
    return false;
  };

  const getStatusPriority = (status) => {
    switch (status) {
      case 'Live': return 4;
      case 'Production': return 3;
      case 'Beta': return 2;
      case 'In Development': return 1;
      default: return 0;
    }
  };

  // Use fetched projects
  const displayProjects = projects;
  const visibleProjects = [...displayProjects]
    .sort((a, b) => {
      const featuredDiff = Number(normalizeFeatured(b.featured)) - Number(normalizeFeatured(a.featured));
      if (featuredDiff !== 0) return featuredDiff;

      const statusDiff = (getStatusPriority(b.status) || 0) - (getStatusPriority(a.status) || 0);
      if (statusDiff !== 0) return statusDiff;

      return (new Date(b.created_at || 0).getTime() || 0) - (new Date(a.created_at || 0).getTime() || 0);
    });

  return (
    <section ref={ref} id="projects" className="section-padding bg-gradient-to-b from-[#0c0c0c] via-[#0a0a0a] to-[#0f0f0f] relative overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-blue-600/10 via-purple-600/5 to-transparent rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/8 via-blue-600/5 to-transparent rounded-full blur-[140px] pointer-events-none" style={{ animationDelay: '1s' }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-pulse"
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
        {/* Enhanced header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="section-header-spacing text-center"
        >
          {/* Section pill */}
          <motion.div 
            className="flex items-center justify-center gap-3 mb-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={isInView ? { width: '3rem' } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-blue-400 font-black tracking-[0.2em] text-xs uppercase relative">
              {t.projects.sectionTitle}
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-blue-400 to-transparent"></span>
            </span>
            <motion.span 
              className="w-12 h-[3px] bg-gradient-to-l from-blue-500 via-indigo-500 to-purple-500 rounded-full"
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
            <span className="text-white">{t.projects.heading}</span>{' '}
            <span className="text-gradient-primary">{t.projects.headingGradient}</span>
          </motion.h2>
          
          <motion.p 
            className="text-gray-400 text-base md:text-lg lg:text-xl font-medium max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {t.projects.description}
          </motion.p>
        </motion.div>

        {/* Enhanced Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 grid-gap-standard"
        >
          {visibleProjects.map((project, index) => {
            const normalizedTechnologies = Array.isArray(project.technologies)
              ? project.technologies
              : typeof project.technologies === 'string'
                ? project.technologies.split(',').map((tech) => tech.trim()).filter(Boolean)
                : [];

            const normalizedStats = project.stats && typeof project.stats === 'object' ? project.stats : {};
            const projectTitle = project.title || 'Untitled Project';
            const projectSubtitle = project.subtitle || project.category || 'Project Showcase';
            const projectDescription = project.description || 'A project built with focus on usability, performance, and product value.';
            const projectCategory = project.category || 'Featured';

            return (
              <motion.div
                key={project.id || index}
                variants={itemVariants}
                className="group relative rounded-3xl border overflow-hidden transition-all duration-700 border-white/[0.08] bg-gradient-to-br from-[#131313] to-[#0f0f0f] hover:border-white/25 hover:shadow-[0_0_60px_rgba(59,130,246,0.1)] card-hover h-full"
              >
                <div className="h-full flex flex-col">
                  <div className="h-64 md:h-56 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700" />

                    {project.image ? (
                      <img
                        src={project.image}
                        alt={projectTitle}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                        loading="lazy"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : null}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/40 transition-all duration-500" />

                    <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-white/30 rounded-xl backdrop-blur-md bg-white/10 flex items-center justify-center shadow-2xl">
                        <FiCode size={28} className="text-white" />
                      </div>
                    </div>

                    <div className="absolute top-3 md:top-4 left-3 md:left-4 flex gap-2 z-10">
                      <span className={`px-2.5 md:px-3 py-1 text-[10px] md:text-xs font-black uppercase tracking-widest rounded-full backdrop-blur-md ${getStatusColor(project.status)} shadow-lg`}>
                        {project.status || 'Featured'}
                      </span>
                    </div>
                    <div className="absolute top-3 md:top-4 right-3 md:right-4 px-2.5 md:px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full shadow-lg z-10">
                      <span className="text-white text-[10px] md:text-xs font-bold">{projectCategory}</span>
                    </div>
                  </div>

                  <div className="flex-1 p-6 md:p-8 space-y-4 md:space-y-6 flex flex-col">
                    <div>
                      <h3 className="text-lg md:text-xl font-black mb-2 text-white tracking-tight group-hover:text-blue-400 transition-colors leading-tight">
                        {projectTitle}
                      </h3>
                      <p className="text-gray-500 text-xs md:text-sm font-semibold">{projectSubtitle}</p>
                    </div>

                    <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-3 flex-grow">
                      {projectDescription}
                    </p>

                    <div className="grid grid-cols-3 gap-3 md:gap-4 py-3 md:py-4 border-y border-white/10">
                      {Object.entries(normalizedStats).slice(0, 3).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <p className="text-base md:text-lg font-black text-white">{value}</p>
                          <p className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest capitalize">{key}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {normalizedTechnologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="px-2.5 md:px-3 py-1 text-[10px] md:text-xs font-black text-blue-300 bg-blue-900/30 rounded-full border border-blue-800/40">
                          {tech}
                        </span>
                      ))}
                      {normalizedTechnologies.length > 4 && (
                        <span className="px-2.5 md:px-3 py-1 text-[10px] md:text-xs font-black text-gray-400 bg-gray-800/30 rounded-full border border-gray-700/40">
                          +{normalizedTechnologies.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 md:gap-3">
                        {project.demo_url && project.demo_url !== '#' && (
                          <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm font-black rounded-lg transition-colors">
                            <FiExternalLink size={14} />
                            {t.projects.demo}
                          </a>
                        )}
                        {project.github_url && project.github_url !== '#' && project.github_url !== '' && (
                          <a 
                            href={project.github_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              console.log('GitHub URL:', project.github_url);
                              if (!project.github_url || project.github_url === '#') {
                                e.preventDefault();
                                alert('GitHub URL not set for this project. Please add it in the admin panel.');
                              }
                            }}
                            className="flex items-center gap-1.5 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-xs md:text-sm font-black rounded-lg transition-colors border border-gray-600"
                          >
                            <FiGithub size={14} />
                            {t.projects.code}
                          </a>
                        )}
                      </div>
                      <FiTrendingUp size={18} className="text-blue-400 hover:text-blue-300 transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-28 md:mt-32"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 glass backdrop-blur-xl text-white font-black text-base rounded-2xl border border-white/20 hover:border-white/40 hover:bg-white/10 transition-all group"
          >
            <span>{t.projects.buildSomething}</span>
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
