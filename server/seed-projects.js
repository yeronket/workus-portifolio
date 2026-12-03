const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const sampleProjects = [
  {
    title: 'Portfolio Website',
    subtitle: 'Personal Portfolio & Blog',
    description: 'A modern, responsive portfolio website built with React and TailwindCSS. Features a blog, project showcase, and contact form.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
    category: 'Full Stack',
    status: 'Live',
    featured: 1,
    demo_url: 'https://yourportfolio.com',
    github_url: 'https://github.com/yeronket/portfolio',
    technologies: JSON.stringify(['React', 'TailwindCSS', 'Node.js', 'Express']),
    stats: JSON.stringify({ views: '5K+', stars: '45', performance: 'A+' })
  },
  {
    title: 'Task Manager App',
    subtitle: 'Productivity Tool',
    description: 'A full-featured task management application with drag-and-drop functionality, team collaboration, and real-time updates.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=800&fit=crop',
    category: 'Frontend',
    status: 'Production',
    featured: 0,
    demo_url: 'https://taskapp-demo.com',
    github_url: 'https://github.com/yeronket/task-manager',
    technologies: JSON.stringify(['React', 'Redux', 'Firebase', 'Material-UI']),
    stats: JSON.stringify({ users: '2K+', tasks: '50K+', efficiency: '+35%' })
  },
  {
    title: 'E-Commerce Platform',
    subtitle: 'Online Shopping Solution',
    description: 'A modern e-commerce platform with payment integration, inventory management, and admin dashboard.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=800&fit=crop',
    category: 'Full Stack',
    status: 'In Development',
    featured: 0,
    demo_url: 'https://shop-demo.com',
    github_url: 'https://github.com/yeronket/ecommerce',
    technologies: JSON.stringify(['Next.js', 'Stripe', 'MongoDB', 'Node.js']),
    stats: JSON.stringify({ products: '500+', orders: '1K+', revenue: '$50K' })
  },
  {
    title: 'Weather Dashboard',
    subtitle: 'Real-time Weather App',
    description: 'A beautiful weather application with forecasts, maps, and location-based alerts.',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=1200&h=800&fit=crop',
    category: 'Frontend',
    status: 'Live',
    featured: 0,
    demo_url: 'https://weather-app-demo.com',
    github_url: 'https://github.com/yeronket/weather-app',
    technologies: JSON.stringify(['React', 'OpenWeather API', 'Chart.js', 'TailwindCSS']),
    stats: JSON.stringify({ cities: '200K+', requests: '1M+', accuracy: '99%' })
  }
];

console.log('🌱 Seeding sample projects...\n');

let completed = 0;

sampleProjects.forEach((project, index) => {
  const sql = `INSERT INTO projects 
    (title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(
    sql,
    [
      project.title,
      project.subtitle,
      project.description,
      project.image,
      project.category,
      project.status,
      project.featured,
      project.demo_url,
      project.github_url,
      project.technologies,
      project.stats
    ],
    function (err) {
      if (err) {
        console.error(`❌ Error adding ${project.title}:`, err.message);
      } else {
        console.log(`✅ Added: ${project.title} (ID: ${this.lastID})`);
      }
      
      completed++;
      
      if (completed === sampleProjects.length) {
        console.log('\n🎉 Sample projects added successfully!');
        console.log('📊 Go to http://localhost:5174/#projects to see them!\n');
        db.close();
      }
    }
  );
});
