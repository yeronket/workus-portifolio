const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

console.log('Checking projects in database...\n');

db.all('SELECT * FROM projects ORDER BY created_at DESC', [], (err, rows) => {
  if (err) {
    console.error('Error fetching projects:', err.message);
    db.close();
    return;
  }
  
  console.log(`Total projects found: ${rows.length}\n`);
  
  if (rows.length > 0) {
    rows.forEach((row, index) => {
      console.log(`Project ${index + 1}:`);
      console.log(`  ID: ${row.id}`);
      console.log(`  Title: ${row.title}`);
      console.log(`  Category: ${row.category}`);
      console.log(`  Featured: ${row.featured ? 'Yes' : 'No'}`);
      console.log(`  Status: ${row.status}`);
      console.log(`  GitHub: ${row.github_url || 'N/A'}`);
      console.log(`  Demo: ${row.demo_url || 'N/A'}`);
      console.log(`  Created: ${row.created_at}`);
      console.log('');
    });
  } else {
    console.log('No projects found in the database!');
  }
  
  db.close();
});
