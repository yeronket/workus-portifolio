const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database (reuse existing database)
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('E-commerce database connected.');
  }
});

/**
 * Initialize e-commerce database tables
 * Creates products, orders, and admins tables with appropriate indexes
 */
function initializeEcommerceTables() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Create products table
      db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price INTEGER NOT NULL,
        category TEXT,
        image_url TEXT,
        stock_quantity INTEGER DEFAULT 0,
        is_digital INTEGER DEFAULT 0,
        is_available INTEGER DEFAULT 1,
        variants TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`, (err) => {
        if (err) {
          console.error('Error creating products table:', err.message);
          reject(err);
        } else {
          console.log('Products table ready.');
        }
      });

      // Create orders table
      db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_number TEXT UNIQUE NOT NULL,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        shipping_address TEXT,
        billing_info TEXT,
        items TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        tax INTEGER NOT NULL,
        total INTEGER NOT NULL,
        status TEXT DEFAULT 'pending',
        payment_intent_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`, (err) => {
        if (err) {
          console.error('Error creating orders table:', err.message);
          reject(err);
        } else {
          console.log('Orders table ready.');
        }
      });

      // Create admins table
      db.run(`CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        email TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME
      )`, (err) => {
        if (err) {
          console.error('Error creating admins table:', err.message);
          reject(err);
        } else {
          console.log('Admins table ready.');
        }
      });

      // Create indexes for performance optimization
      db.run(`CREATE INDEX IF NOT EXISTS idx_products_category ON products(category)`, (err) => {
        if (err) {
          console.error('Error creating products category index:', err.message);
        } else {
          console.log('Products category index ready.');
        }
      });

      db.run(`CREATE INDEX IF NOT EXISTS idx_products_available ON products(is_available)`, (err) => {
        if (err) {
          console.error('Error creating products available index:', err.message);
        } else {
          console.log('Products available index ready.');
        }
      });

      db.run(`CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)`, (err) => {
        if (err) {
          console.error('Error creating orders status index:', err.message);
        } else {
          console.log('Orders status index ready.');
        }
      });

      db.run(`CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(customer_email)`, (err) => {
        if (err) {
          console.error('Error creating orders email index:', err.message);
          reject(err);
        } else {
          console.log('Orders email index ready.');
          console.log('E-commerce database initialization complete.');
          resolve();
        }
      });
    });
  });
}

module.exports = {
  db,
  initializeEcommerceTables
};
