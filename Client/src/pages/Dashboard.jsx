import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiHome, FiFolder, FiMail, FiSettings,
  FiLogOut, FiEdit, FiTrash2, FiPlus, FiEye, FiBarChart2,
  FiTrendingUp, FiMessageSquare, FiX, FiSave, FiStar, FiMenu
} from 'react-icons/fi';
import GitHubImport from '../components/GitHubImport';

const API_BASE = import.meta.env.VITE_API_URL || '';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalMessages: 0,
    totalViews: 0,
    portfolioViews: 0
  });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    image: '',
    category: '',
    status: 'In Development',
    featured: false,
    demo_url: '',
    github_url: '',
    technologies: '',
    stats: ''
  });
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const normalizeFeaturedValue = (value) => {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value === 1 || value === 1.0;
    if (typeof value === 'string') return ['1', 'true', 'yes', 'y'].includes(value.trim().toLowerCase());
    return false;
  };

  const fetchDashboardData = async () => {
    try {
      // Fetch messages
      const messagesRes = await fetch(`${API_BASE}/api/messages`);
      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        setMessages(messagesData);
        setStats(prev => ({ ...prev, totalMessages: messagesData.length }));
      }

      // Fetch projects
      const projectsRes = await fetch(`${API_BASE}/api/projects`);
      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        setProjects(projectsData);
        setStats(prev => ({ ...prev, totalProjects: projectsData.length }));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/messages/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setMessages(messages.filter(msg => msg.id !== id));
        alert('Message deleted successfully!');
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      alert('Failed to delete message.');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/projects/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setProjects(projects.filter(proj => proj.id !== id));
        alert('Project deleted successfully!');
        fetchDashboardData();
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project.');
    }
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    
    if (item && type === 'project') {
      setFormData({
        title: item.title || '',
        subtitle: item.subtitle || '',
        description: item.description || '',
        image: item.image || '',
        category: item.category || '',
        status: item.status || 'In Development',
        featured: normalizeFeaturedValue(item.featured),
        demo_url: item.demo_url || '',
        github_url: item.github_url || '',
        technologies: Array.isArray(item.technologies) ? item.technologies.join(', ') : '',
        stats: typeof item.stats === 'object' ? JSON.stringify(item.stats) : ''
      });
    } else {
      setFormData({
        title: '',
        subtitle: '',
        description: '',
        image: '',
        category: '',
        status: 'In Development',
        featured: false,
        demo_url: '',
        github_url: '',
        technologies: '',
        stats: ''
      });
    }
    
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setEditingItem(null);
    setFormData({
      title: '',
      subtitle: '',
      description: '',
      image: '',
      category: '',
      status: 'In Development',
      featured: false,
      demo_url: '',
      github_url: '',
      technologies: '',
      stats: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Parse technologies and stats
      const technologies = formData.technologies
        .split(',')
        .map(tech => tech.trim())
        .filter(tech => tech !== '');
      
      let stats = {};
      if (formData.stats) {
        try {
          stats = JSON.parse(formData.stats);
        } catch (err) {
          alert('Invalid JSON format in stats field');
          setLoading(false);
          return;
        }
      }

      const projectData = {
        ...formData,
        technologies,
        stats
      };

      const url = editingItem
        ? `${API_BASE}/api/projects/${editingItem.id}`
        : `${API_BASE}/api/projects`;
      
      const method = editingItem ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
      });

      if (response.ok) {
        alert(editingItem ? 'Project updated successfully!' : 'Project created successfully!');
        closeModal();
        fetchDashboardData();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to save project');
      }
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  // Sidebar navigation items
  const navItems = [
    { id: 'overview', label: 'Overview', icon: FiBarChart2 },
    { id: 'projects', label: 'Projects', icon: FiFolder },
    { id: 'messages', label: 'Messages', icon: FiMail },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-3 bg-[#0d0d0d] border border-white/10 rounded-xl text-white hover:bg-white/5"
      >
        <FiMenu size={24} />
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static top-0 left-0 h-full z-40
        w-64 bg-[#0d0d0d] border-r border-white/10 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-black text-lg">W</span>
            </div>
            <div>
              <h1 className="text-xl font-black">Dashboard</h1>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </div>
        </div>

        <div className="px-4 pt-4">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-sm font-bold text-gray-300">Dashboard</span>
            <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.9)]" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 font-bold transition-all"
          >
            <FiHome size={20} />
            View Portfolio
          </a>
          <button
            onClick={() => {
              localStorage.removeItem('isAuthenticated');
              localStorage.removeItem('authTime');
              window.location.href = '/login';
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 font-bold transition-all"
          >
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full md:w-auto">
        {/* Header */}
        <header className="bg-[#0d0d0d] border-b border-white/10 p-6 pl-20 md:pl-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black capitalize">{activeTab}</h2>
              <p className="text-gray-400 text-sm">Manage your portfolio content</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl">
                <span className="text-green-400 font-bold text-sm">● Online</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Projects', value: stats.totalProjects || 0, icon: FiFolder, color: 'blue' },
                  { label: 'Messages', value: messages.length, icon: FiMessageSquare, color: 'purple' },
                  { label: 'Portfolio Views', value: '1.2K', icon: FiEye, color: 'green' },
                  { label: 'Growth', value: '+12%', icon: FiTrendingUp, color: 'pink' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/10 border border-${stat.color}-500/20 flex items-center justify-center text-${stat.color}-400`}>
                        <stat.icon size={24} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-black mb-1">{stat.value}</h3>
                    <p className="text-gray-400 text-sm font-bold">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Messages */}
              <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-black mb-4">Recent Messages</h3>
                <div className="space-y-3">
                  {messages.slice(0, 5).map((msg) => (
                    <div key={msg.id} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-bold">{msg.name}</p>
                          <p className="text-gray-400 text-sm">{msg.email}</p>
                          <p className="text-gray-300 text-sm mt-2">{msg.message}</p>
                        </div>
                        <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* GitHub Import Section */}
              <GitHubImport onImportComplete={fetchDashboardData} />

              {/* Divider */}
              <div className="flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="text-gray-500 text-sm font-bold">OR ADD MANUALLY</span>
                <div className="flex-1 h-px bg-white/10"></div>
              </div>

              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black">Manage Projects</h3>
                <button
                  onClick={() => openModal('project')}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all"
                >
                  <FiPlus size={20} />
                  Add Project
                </button>
              </div>

              {projects.length === 0 ? (
                <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-12 text-center">
                  <FiFolder size={48} className="mx-auto text-gray-600 mb-4" />
                  <p className="text-gray-400 font-bold mb-4">No projects yet</p>
                  <button
                    onClick={() => openModal('project')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all"
                  >
                    <FiPlus size={20} />
                    Create Your First Project
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {projects.map((project) => (
                    <div key={project.id} className="bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
                      <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
                        {project.image && (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        )}
                        {normalizeFeaturedValue(project.featured) && (
                          <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-500/20 border border-yellow-400/40 rounded-full backdrop-blur-md">
                            <span className="text-yellow-400 text-xs font-black flex items-center gap-1">
                              <FiStar size={12} className="fill-yellow-400" />
                              Featured
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="text-lg font-black mb-1">{project.title}</h4>
                            <p className="text-gray-500 text-sm">{project.subtitle}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs font-bold rounded-lg ${
                            project.status === 'Production' ? 'bg-green-500/10 text-green-400' :
                            project.status === 'Live' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.slice(0, 3).map((tech, i) => (
                              <span key={i} className="px-2 py-1 text-xs font-bold bg-blue-500/10 text-blue-400 rounded-md">
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 3 && (
                              <span className="px-2 py-1 text-xs font-bold bg-gray-500/10 text-gray-400 rounded-md">
                                +{project.technologies.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => openModal('project', project)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all"
                          >
                            <FiEdit size={16} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl text-sm font-bold transition-all"
                          >
                            <FiTrash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black">Contact Messages</h3>
                <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 font-bold">
                  {messages.length} Total
                </span>
              </div>

              <div className="space-y-4">
                {messages.length === 0 ? (
                  <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-12 text-center">
                    <FiMessageSquare size={48} className="mx-auto text-gray-600 mb-4" />
                    <p className="text-gray-400 font-bold">No messages yet</p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-black">{msg.name}</h4>
                          <a href={`mailto:${msg.email}`} className="text-blue-400 text-sm hover:underline">
                            {msg.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg transition-all"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{msg.message}</p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-black mb-6">Profile Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Worku Teshome"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="workuteshome01@gmail.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-2">Bio</label>
                    <textarea
                      rows={4}
                      defaultValue="Full Stack Developer passionate about building modern web applications"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all">
                    <FiSave size={20} />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal (for adding/editing) */}
      {showModal && modalType === 'project' && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0d0d0d] border border-white/10 rounded-2xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto my-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black">{editingItem ? 'Edit Project' : 'Add New Project'}</h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <FiX size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmitProject} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Project Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="E.g., HRMS System"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              {/* Subtitle */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Subtitle</label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleInputChange}
                  placeholder="E.g., Enterprise HR Solution"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="Describe your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              {/* Category and Status */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="E.g., Full Stack"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="In Development">In Development</option>
                    <option value="Live">Live</option>
                    <option value="Production">Production</option>
                    <option value="Beta">Beta</option>
                  </select>
                </div>
              </div>

              {/* Demo and GitHub URLs */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Demo URL</label>
                  <input
                    type="url"
                    name="demo_url"
                    value={formData.demo_url}
                    onChange={handleInputChange}
                    placeholder="https://demo.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">GitHub URL</label>
                  <input
                    type="url"
                    name="github_url"
                    value={formData.github_url}
                    onChange={handleInputChange}
                    placeholder="https://github.com/..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Technologies (comma-separated)</label>
                <input
                  type="text"
                  name="technologies"
                  value={formData.technologies}
                  onChange={handleInputChange}
                  placeholder="React, Node.js, MongoDB, TailwindCSS"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <p className="text-xs text-gray-500 mt-1">Separate technologies with commas</p>
              </div>

              {/* Stats */}
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Stats (JSON format)</label>
                <textarea
                  name="stats"
                  value={formData.stats}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder='{"users": "500+", "modules": "12", "uptime": "99.9%"}'
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">Optional: Add project statistics in JSON format</p>
              </div>

              {/* Featured */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="featured"
                  id="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="w-5 h-5 rounded bg-white/5 border-white/10 text-blue-600 focus:ring-2 focus:ring-blue-500/20"
                />
                <label htmlFor="featured" className="text-sm font-bold text-gray-300 cursor-pointer">
                  Mark as Featured Project
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : editingItem ? 'Update Project' : 'Create Project'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
