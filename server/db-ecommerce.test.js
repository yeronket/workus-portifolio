const { db, initializeEcommerceTables } = require('./db-ecommerce');

/**
 * Test database initialization
 */
async function testDatabaseInitialization() {
  console.log('Testing e-commerce database initialization...\n');

  try {
    // Initialize tables
    await initializeEcommerceTables();
    console.log('✓ Database initialization successful\n');

    // Verify products table exists
    await new Promise((resolve, reject) => {
      db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='products'", [], (err, row) => {
        if (err) reject(err);
        else if (!row) reject(new Error('Products table not found'));
        else {
          console.log('✓ Products table exists');
          resolve();
        }
      });
    });

    // Verify orders table exists
    await new Promise((resolve, reject) => {
      db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='orders'", [], (err, row) => {
        if (err) reject(err);
        else if (!row) reject(new Error('Orders table not found'));
        else {
          console.log('✓ Orders table exists');
          resolve();
        }
      });
    });

    // Verify admins table exists
    await new Promise((resolve, reject) => {
      db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='admins'", [], (err, row) => {
        if (err) reject(err);
        else if (!row) reject(new Error('Admins table not found'));
        else {
          console.log('✓ Admins table exists');
          resolve();
        }
      });
    });

    // Verify indexes exist
    await new Promise((resolve, reject) => {
      db.all("SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'", [], (err, rows) => {
        if (err) reject(err);
        else if (rows.length !== 4) reject(new Error(`Expected 4 indexes, found ${rows.length}`));
        else {
          console.log(`✓ All ${rows.length} indexes created successfully`);
          resolve();
        }
      });
    });

    console.log('\n✓ All tests passed!');
    db.close();
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Test failed:', error.message);
    db.close();
    process.exit(1);
  }
}

testDatabaseInitialization();
