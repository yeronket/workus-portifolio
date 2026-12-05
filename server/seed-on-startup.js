const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');

const CONSTANT_PROJECTS = [
  {
    title: 'ShopVibe Ecommerce',
    subtitle: 'Modern Commerce Platform',
    description: 'A full-stack e-commerce application for browsing products, managing carts, and placing orders with a clean storefront experience.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    category: 'Full Stack',
    status: 'Live',
    featured: 1,
    demo_url: '',
    github_url: 'https://github.com/yeronket/shopvibe-ecommerce.git',
    technologies: JSON.stringify(['React', 'Node.js', 'Express', 'SQLite', 'Tailwind CSS']),
    stats: JSON.stringify({ users: '1.2K', orders: '320', rating: '4.9' })
  },
  {
    title: 'Mesob HRMS',
    subtitle: 'Human Resource Management System',
    description: 'A modern HR platform for employee management, attendance tracking, leave requests, and administrative workflows.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    category: 'Full Stack',
    status: 'Live',
    featured: 1,
    demo_url: '',
    github_url: 'https://github.com/Henokwty/Mesob-HRMS.git',
    technologies: JSON.stringify(['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS']),
    stats: JSON.stringify({ employees: '250+', modules: '12', uptime: '99.9%' })
  },
  {
    title: 'Subscription Management System',
    subtitle: 'Subscription & Billing Platform',
    description: 'A subscription management platform for tracking plans, billing cycles, customer accounts, and recurring revenue efficiently.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    category: 'Full Stack',
    status: 'Live',
    featured: 0,
    demo_url: '',
    github_url: 'https://github.com/TolesaTesfaye/EAGLES-TEAM-.git',
    technologies: JSON.stringify(['React', 'JavaScript', 'Tailwind CSS', 'UI Design']),
    stats: JSON.stringify({ members: '40+', teams: '8', tasks: '120+' })
  },
  {
    title: 'Smart Leave Management System',
    subtitle: 'Attendance & Leave Automation',
    description: 'A modern leave and attendance solution for managing approvals, employee time-off requests, and team scheduling efficiently.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    category: 'Full Stack',
    status: 'Live',
    featured: 0,
    demo_url: '',
    github_url: 'https://github.com/yeronket/smart-leave-management-system.git',
    technologies: JSON.stringify(['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS']),
    stats: JSON.stringify({ employees: '500+', requests: '1200', approval: '98%' })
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
  },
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
  }
];

function seedProjects() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath);

    db.serialize(() => {
      // Check if projects table is empty
      db.get('SELECT COUNT(*) as count FROM projects', (err, row) => {
        if (err) {
          console.error('Error checking projects count:', err);
          db.close();
          reject(err);
          return;
        }

        if (row.count > 0) {
          console.log(`✓ Database already has ${row.count} projects. Skipping seed.`);
          db.close();
          resolve();
          return;
        }

        console.log('📦 Database is empty. Seeding 8 constant projects...');

        const stmt = db.prepare(`
          INSERT INTO projects (title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        let inserted = 0;
        CONSTANT_PROJECTS.forEach((project, index) => {
          stmt.run(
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
            project.stats,
            (err) => {
              if (err) {
                console.error(`✗ Error inserting project ${index + 1}:`, err);
              } else {
                inserted++;
                console.log(`✓ Added (${inserted}/8): ${project.title}`);
              }
            }
          );
        });

        stmt.finalize(() => {
          console.log(`\n✅ Successfully seeded ${inserted} projects to database!`);
          db.close();
          resolve();
        });
      });
    });
  });
}

module.exports = { seedProjects };
