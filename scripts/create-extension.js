#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise(resolve => {
    rl.question(prompt, resolve);
  });
}

async function createExtension() {
  console.log('🚀 Create a new Raycast extension\n');

  try {
    const name = await question('Extension name (lowercase-with-dashes): ');
    if (!name || !name.match(/^[a-z0-9-]+$/)) {
      console.error('❌ Invalid extension name. Use lowercase letters, numbers, and dashes only.');
      process.exit(1);
    }

    const title = await question('Extension title (Display Name): ');
    const description = await question('Extension description: ');

    const templateDir = path.join(__dirname, '../templates/extension-template');
    const targetDir = path.join(__dirname, '../extensions', name);

    // Check if extension already exists
    if (fs.existsSync(targetDir)) {
      console.error(`❌ Extension '${name}' already exists!`);
      process.exit(1);
    }

    // Copy template
    console.log('\n📦 Creating extension...');
    copyDir(templateDir, targetDir);

    // Update package.json
    const packageJsonPath = path.join(targetDir, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    packageJson.name = name;
    packageJson.title = title;
    packageJson.description = description;
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');

    console.log('✅ Extension created successfully!\n');
    console.log(`Location: extensions/${name}`);
    console.log('\nNext steps:');
    console.log(`  1. cd extensions/${name}`);
    console.log('  2. npm install');
    console.log('  3. npm run dev');
    console.log(`  4. Edit src/index.tsx to add your functionality\n`);

  } catch (error) {
    console.error('❌ Error creating extension:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

createExtension();
