const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_TYPE = process.env.DB_TYPE || 'sqlite';

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint for Render
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    database: DB_TYPE.toUpperCase()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Portfolio API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      contact: '/api/contact',
      messages: '/api/messages',
      projects: '/api/projects'
    }
  });
});

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Function to send email notification
async function sendEmailNotification(name, email, message) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    console.log('Email credentials not configured. Skipping email notification.');
    return { success: false, error: 'Email not configured' };
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER,
    subject: `New Contact Form Message from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">New Contact Form Submission</h2>
        
        <div style="margin: 20px 0;">
          <p style="margin: 10px 0;"><strong style="color: #374151;">Name:</strong> ${name}</p>
          <p style="margin: 10px 0;"><strong style="color: #374151;">Email:</strong> <a href="mailto:${email}" style="color: #3b82f6;">${email}</a></p>
        </div>
        
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p style="margin: 0; color: #374151;"><strong>Message:</strong></p>
          <p style="margin: 10px 0 0 0; color: #1f2937; line-height: 1.6;">${message}</p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
        
        <p style="color: #6b7280; font-size: 12px; margin: 10px 0;">
          This email was sent from your portfolio contact form at ${new Date().toLocaleString()}
        </p>
        
        <div style="margin-top: 20px;">
          <a href="mailto:${email}?subject=Re: Your message from my portfolio" 
             style="display: inline-block; background-color: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            Reply to ${name}
          </a>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
}

// Database setup based on DB_TYPE
let db;
if (DB_TYPE === 'mysql') {
  db = require('./db-mysql');
} else {
  db = require('./db');
}

// Initialize e-commerce database tables
const { initializeEcommerceTables } = require('./db-ecommerce');
initializeEcommerceTables().catch(err => {
  console.error('Failed to initialize e-commerce tables:', err);
});

// GitHub repository import endpoint
app.get('/api/github/repos', async (req, res) => {
  const username = req.query.username?.trim();

  if (!username) {
    return res.status(400).json({ error: 'GitHub username is required.' });
  }

  try {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`;
    const headers = {
      'User-Agent': 'Portfolio-App',
      Accept: 'application/vnd.github+json',
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    // Add timeout and signal for better error handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

    const response = await fetch(url, { 
      headers,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    const text = await response.text();

    if (!response.ok) {
      let errorMessage = 'Failed to fetch repositories';
      try {
        const parsed = JSON.parse(text);
        errorMessage = parsed.message || errorMessage;
      } catch (err) {
        errorMessage = text || errorMessage;
      }

      return res.status(response.status).json({
        error: errorMessage,
        message: errorMessage,
      });
    }

    const data = JSON.parse(text);
    const repos = Array.isArray(data)
      ? data.filter(repo => !repo.fork).sort((a, b) => b.stargazers_count - a.stargazers_count)
      : [];

    res.json(repos);
  } catch (error) {
    console.error('GitHub import error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to fetch repositories from GitHub.';
    
    if (error.name === 'AbortError') {
      errorMessage = 'Request timeout. Please check your internet connection and try again.';
    } else if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') {
      errorMessage = 'Cannot reach GitHub. Please check your internet connection or DNS settings.';
    } else if (error.code === 'ECONNREFUSED') {
      errorMessage = 'Connection refused. Please check your firewall or proxy settings.';
    } else if (error.cause?.code === 'UND_ERR_CONNECT_TIMEOUT') {
      errorMessage = 'Connection timeout. Please check your internet connection or try again later.';
    }
    
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Endpoint to save a contact message
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Save to database
    if (DB_TYPE === 'mysql') {
      // MySQL query
      const [result] = await db.query(
        'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
        [name, email, message]
      );
      
      // Send email notification
      const emailResult = await sendEmailNotification(name, email, message);
      
      res.status(201).json({ 
        success: true, 
        id: result.insertId,
        message: 'Message saved successfully!',
        emailSent: emailResult.success
      });
    } else {
      // SQLite query
      const sql = 'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)';
      db.run(sql, [name, email, message], async function (err) {
        if (err) {
          console.error('Failed to insert message:', err.message);
          return res.status(500).json({ error: 'Failed to save message.' });
        }
        
        // Send email notification
        const emailResult = await sendEmailNotification(name, email, message);
        
        res.status(201).json({ 
          success: true, 
          id: this.lastID,
          message: 'Message saved successfully!',
          emailSent: emailResult.success
        });
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to save message.' });
  }
});

// Endpoint to get all messages (optional - for admin view)
app.get('/api/messages', async (req, res) => {
  try {
    if (DB_TYPE === 'mysql') {
      // MySQL query
      const [rows] = await db.query('SELECT * FROM messages ORDER BY created_at DESC');
      res.json(rows);
    } else {
      // SQLite query
      db.all('SELECT * FROM messages ORDER BY created_at DESC', [], (err, rows) => {
        if (err) {
          console.error('Failed to fetch messages:', err.message);
          return res.status(500).json({ error: 'Failed to fetch messages.' });
        }
        res.json(rows);
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to fetch messages.' });
  }
});

// Endpoint to delete a message
app.delete('/api/messages/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (DB_TYPE === 'mysql') {
      const [result] = await db.query('DELETE FROM messages WHERE id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Message not found.' });
      }
      res.json({ success: true, message: 'Message deleted successfully!' });
    } else {
      db.run('DELETE FROM messages WHERE id = ?', [id], function (err) {
        if (err) {
          console.error('Failed to delete message:', err.message);
          return res.status(500).json({ error: 'Failed to delete message.' });
        }
        if (this.changes === 0) {
          return res.status(404).json({ error: 'Message not found.' });
        }
        res.json({ success: true, message: 'Message deleted successfully!' });
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to delete message.' });
  }
});

// ========== PROJECTS ENDPOINTS ==========

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    if (DB_TYPE === 'mysql') {
      const [rows] = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
      res.json(rows);
    } else {
      db.all('SELECT * FROM projects ORDER BY created_at DESC', [], (err, rows) => {
        if (err) {
          console.error('Failed to fetch projects:', err.message);
          return res.status(500).json({ error: 'Failed to fetch projects.' });
        }
        // Parse JSON fields
        const projects = rows.map(row => ({
          ...row,
          technologies: row.technologies ? JSON.parse(row.technologies) : [],
          stats: row.stats ? JSON.parse(row.stats) : {}
        }));
        res.json(projects);
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to fetch projects.' });
  }
});

// Get single project
app.get('/api/projects/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    if (DB_TYPE === 'mysql') {
      const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [id]);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Project not found.' });
      }
      res.json(rows[0]);
    } else {
      db.get('SELECT * FROM projects WHERE id = ?', [id], (err, row) => {
        if (err) {
          console.error('Failed to fetch project:', err.message);
          return res.status(500).json({ error: 'Failed to fetch project.' });
        }
        if (!row) {
          return res.status(404).json({ error: 'Project not found.' });
        }
        // Parse JSON fields
        const project = {
          ...row,
          technologies: row.technologies ? JSON.parse(row.technologies) : [],
          stats: row.stats ? JSON.parse(row.stats) : {}
        };
        res.json(project);
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to fetch project.' });
  }
});

// Create new project
app.post('/api/projects', async (req, res) => {
  const { title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required.' });
  }

  const techString = JSON.stringify(technologies || []);
  const statsString = JSON.stringify(stats || {});
  const featuredBool = featured === true || featured === 1 || featured === '1' || String(featured).toLowerCase() === 'true';
  const featuredInt = featuredBool ? 1 : 0;

  try {
    if (DB_TYPE === 'mysql') {
      const [result] = await db.query(
        'INSERT INTO projects (title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [title, subtitle, description, image, category, status, featuredInt, demo_url, github_url, techString, statsString]
      );
      res.status(201).json({ success: true, id: result.insertId, message: 'Project created successfully!' });
    } else {
      const sql = 'INSERT INTO projects (title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
      db.run(sql, [title, subtitle, description, image, category, status, featuredInt, demo_url, github_url, techString, statsString], function (err) {
        if (err) {
          console.error('Failed to create project:', err.message);
          return res.status(500).json({ error: 'Failed to create project.' });
        }
        res.status(201).json({ success: true, id: this.lastID, message: 'Project created successfully!' });
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to create project.' });
  }
});

// Update project
app.put('/api/projects/:id', async (req, res) => {
  const { id } = req.params;
  const { title, subtitle, description, image, category, status, featured, demo_url, github_url, technologies, stats } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required.' });
  }

  const techString = JSON.stringify(technologies || []);
  const statsString = JSON.stringify(stats || {});
  const featuredBool = featured === true || featured === 1 || featured === '1' || String(featured).toLowerCase() === 'true';
  const featuredInt = featuredBool ? 1 : 0;

  try {
    if (DB_TYPE === 'mysql') {
      const [result] = await db.query(
        'UPDATE projects SET title = ?, subtitle = ?, description = ?, image = ?, category = ?, status = ?, featured = ?, demo_url = ?, github_url = ?, technologies = ?, stats = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [title, subtitle, description, image, category, status, featuredInt, demo_url, github_url, techString, statsString, id]
      );
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Project not found.' });
      }
      res.json({ success: true, message: 'Project updated successfully!' });
    } else {
      const sql = 'UPDATE projects SET title = ?, subtitle = ?, description = ?, image = ?, category = ?, status = ?, featured = ?, demo_url = ?, github_url = ?, technologies = ?, stats = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
      db.run(sql, [title, subtitle, description, image, category, status, featuredInt, demo_url, github_url, techString, statsString, id], function (err) {
        if (err) {
          console.error('Failed to update project:', err.message);
          return res.status(500).json({ error: 'Failed to update project.' });
        }
        if (this.changes === 0) {
          return res.status(404).json({ error: 'Project not found.' });
        }
        res.json({ success: true, message: 'Project updated successfully!' });
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to update project.' });
  }
});

// Delete project
app.delete('/api/projects/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (DB_TYPE === 'mysql') {
      const [result] = await db.query('DELETE FROM projects WHERE id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Project not found.' });
      }
      res.json({ success: true, message: 'Project deleted successfully!' });
    } else {
      db.run('DELETE FROM projects WHERE id = ?', [id], function (err) {
        if (err) {
          console.error('Failed to delete project:', err.message);
          return res.status(500).json({ error: 'Failed to delete project.' });
        }
        if (this.changes === 0) {
          return res.status(404).json({ error: 'Project not found.' });
        }
        res.json({ success: true, message: 'Project deleted successfully!' });
      });
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// Import seed function
const { seedProjects } = require('./seed-on-startup');

// Start server and seed database if empty
app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Using database: ${DB_TYPE.toUpperCase()}`);
  
  // Seed projects on startup if database is empty
  try {
    await seedProjects();
  } catch (error) {
    console.error('Error during database seeding:', error);
  }
});
