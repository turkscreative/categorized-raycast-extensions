#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating extensions...\n');

const extensionsDir = path.join(__dirname, '../extensions');
let hasErrors = false;

// Check if extensions directory exists
if (!fs.existsSync(extensionsDir)) {
  console.log('✅ No extensions directory found (this is ok for new setup)');
  process.exit(0);
}

// Get all extension directories
const extensions = fs.readdirSync(extensionsDir).filter(file => {
  const fullPath = path.join(extensionsDir, file);
  return fs.statSync(fullPath).isDirectory();
});

if (extensions.length === 0) {
  console.log('✅ No extensions to validate yet');
  process.exit(0);
}

console.log(`Found ${extensions.length} extension(s) to validate\n`);

// Validate each extension
extensions.forEach(ext => {
  const extPath = path.join(extensionsDir, ext);
  const packageJsonPath = path.join(extPath, 'package.json');
  const srcPath = path.join(extPath, 'src');

  console.log(`Checking: ${ext}`);

  // Check for package.json
  if (!fs.existsSync(packageJsonPath)) {
    console.error(`  ❌ Missing package.json`);
    hasErrors = true;
  } else {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

      // Validate required fields
      const requiredFields = ['name', 'title', 'description', 'commands'];
      requiredFields.forEach(field => {
        if (!packageJson[field]) {
          console.error(`  ❌ Missing required field: ${field}`);
          hasErrors = true;
        }
      });

      // Validate commands
      if (packageJson.commands && Array.isArray(packageJson.commands)) {
        packageJson.commands.forEach(cmd => {
          const cmdPath = path.join(srcPath, cmd.name + '.tsx');
          const indexPath = path.join(srcPath, 'index.tsx');

          if (cmd.name === 'index' && !fs.existsSync(indexPath)) {
            console.error(`  ❌ Missing command file: src/index.tsx`);
            hasErrors = true;
          } else if (cmd.name !== 'index' && !fs.existsSync(cmdPath)) {
            console.error(`  ❌ Missing command file: src/${cmd.name}.tsx`);
            hasErrors = true;
          }
        });
      }

      if (!hasErrors) {
        console.log(`  ✅ Valid`);
      }
    } catch (error) {
      console.error(`  ❌ Invalid package.json: ${error.message}`);
      hasErrors = true;
    }
  }

  // Check for src directory
  if (!fs.existsSync(srcPath)) {
    console.error(`  ❌ Missing src directory`);
    hasErrors = true;
  }

  console.log('');
});

if (hasErrors) {
  console.error('❌ Validation failed with errors');
  process.exit(1);
} else {
  console.log('✅ All extensions are valid!');
  process.exit(0);
}
