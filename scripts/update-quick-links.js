#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 Updating quick links...\n');

const linksPath = path.join(__dirname, '../quick-links/links.json');

try {
  // Read current links
  const linksData = JSON.parse(fs.readFileSync(linksPath, 'utf-8'));

  // Update timestamp
  const now = new Date();
  const dateString = now.toISOString().split('T')[0];
  linksData.lastUpdated = dateString;

  // Sort categories alphabetically
  linksData.categories.sort((a, b) => a.name.localeCompare(b.name));

  // Sort links within each category
  linksData.categories.forEach(category => {
    category.links.sort((a, b) => a.name.localeCompare(b.name));
  });

  // Write back with pretty formatting
  fs.writeFileSync(linksPath, JSON.stringify(linksData, null, 2) + '\n');

  console.log('✅ Quick links updated successfully!');
  console.log(`   Last updated: ${dateString}`);
  console.log(`   Categories: ${linksData.categories.length}`);
  console.log(`   Total links: ${linksData.categories.reduce((sum, cat) => sum + cat.links.length, 0)}`);

} catch (error) {
  console.error('❌ Failed to update quick links:', error.message);
  process.exit(1);
}
