# Development Guide

This guide will help you develop, manage, and automate your custom Raycast extensions.

## Table of Contents

- [Getting Started](#getting-started)
- [Creating Your First Extension](#creating-your-first-extension)
- [Quick Links System](#quick-links-system)
- [Development Workflow](#development-workflow)
- [GitHub Automation](#github-automation)
- [Publishing Extensions](#publishing-extensions)
- [Best Practices](#best-practices)

## Getting Started

### Prerequisites

- Node.js 20+ installed
- Raycast app installed
- Git configured
- GitHub account

### Initial Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install dependencies for existing extensions:
   ```bash
   cd extensions/quick-links
   npm install
   ```

## Creating Your First Extension

### Using the Interactive Script

The easiest way to create a new extension:

```bash
node scripts/create-extension.js
```

This will prompt you for:
- Extension name (e.g., `my-extension`)
- Display title (e.g., `My Extension`)
- Description

### Manual Creation

1. Copy the template:
   ```bash
   cp -r templates/extension-template extensions/my-extension
   ```

2. Update `extensions/my-extension/package.json`:
   ```json
   {
     "name": "my-extension",
     "title": "My Extension",
     "description": "What my extension does"
   }
   ```

3. Implement your logic in `extensions/my-extension/src/index.tsx`

### Extension Structure

```
extensions/my-extension/
├── package.json          # Extension manifest
├── tsconfig.json         # TypeScript config
├── README.md             # Documentation
├── assets/               # Icons and images
│   └── icon.png
└── src/                  # Source code
    ├── index.tsx         # Main command
    └── utils.ts          # Helper functions
```

## Quick Links System

The Quick Links extension lets you access frequently used URLs directly from Raycast.

### Configuration File

Edit `quick-links/links.json`:

```json
{
  "version": "1.0.0",
  "lastUpdated": "2025-11-16",
  "categories": [
    {
      "name": "Development",
      "icon": "💻",
      "links": [
        {
          "name": "GitHub",
          "url": "https://github.com",
          "description": "GitHub homepage",
          "keywords": ["github", "git", "code"]
        }
      ]
    }
  ]
}
```

### Adding New Links

1. Edit `quick-links/links.json`
2. Add your link to the appropriate category
3. Run update script:
   ```bash
   npm run update-links
   ```

### Using Quick Links

In Raycast:
1. Open Raycast (Cmd+Space)
2. Type "Quick Links" or "Search Links"
3. Browse or search for your link
4. Press Enter to open

## Development Workflow

### Local Development

```bash
# Navigate to your extension
cd extensions/my-extension

# Install dependencies
npm install

# Start development mode (opens in Raycast)
npm run dev

# In another terminal, make changes to src/
# Raycast will hot-reload your changes
```

### Linting and Formatting

```bash
# Lint all extensions
npm run lint

# Auto-fix linting issues
npm run fix-lint
```

### Building

```bash
# Build a specific extension
cd extensions/my-extension
npm run build

# Validate all extensions
npm run validate
```

## GitHub Automation

This repository includes automated workflows:

### Validation Workflow

**Trigger**: Push to main or feature branches with extension changes

**Actions**:
- Validates extension structure
- Runs linting
- Builds extensions
- Comments on PRs

**File**: `.github/workflows/validate-extensions.yml`

### Auto-Update Workflow

**Trigger**: Daily at 2 AM UTC or manual dispatch

**Actions**:
- Updates quick links
- Sorts categories and links
- Commits changes automatically
- Checks for outdated dependencies

**File**: `.github/workflows/auto-update.yml`

### Publish Workflow

**Trigger**: Manual dispatch with extension name

**Actions**:
- Validates the extension
- Builds for production
- Provides publishing instructions

**File**: `.github/workflows/publish-extension.yml`

### Running Workflows Manually

1. Go to GitHub Actions tab
2. Select the workflow
3. Click "Run workflow"
4. Fill in required inputs (if any)

## Publishing Extensions

### To Raycast Store

1. Ensure your extension is complete and tested
2. Build the extension:
   ```bash
   cd extensions/my-extension
   npm run build
   ```

3. Use GitHub Actions:
   - Go to Actions → "Publish Extension"
   - Run workflow with your extension name
   - Follow the instructions provided

4. Or publish manually:
   ```bash
   npm run publish
   ```

5. Follow Raycast's review process

### Publishing Checklist

- [ ] Extension works in development mode
- [ ] All commands have proper icons
- [ ] README.md is complete
- [ ] Screenshots added (if applicable)
- [ ] No console errors
- [ ] Tested edge cases
- [ ] Version number updated

## Best Practices

### Code Organization

```typescript
// Good: Separate concerns
// src/index.tsx - Main UI component
// src/api.ts - API calls
// src/utils.ts - Helper functions
// src/types.ts - TypeScript types

// Bad: Everything in one file
// src/index.tsx - 1000+ lines of code
```

### Error Handling

```typescript
import { showToast, Toast } from "@raycast/api";

try {
  await fetchData();
  await showToast({
    style: Toast.Style.Success,
    title: "Success!",
  });
} catch (error) {
  await showToast({
    style: Toast.Style.Failure,
    title: "Failed to fetch data",
    message: String(error),
  });
}
```

### State Management

```typescript
import { useState, useEffect } from "react";

export default function Command() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setIsLoading(true);
    try {
      const result = await fetchData();
      setData(result);
    } finally {
      setIsLoading(false);
    }
  }

  return <List isLoading={isLoading}>{/* ... */}</List>;
}
```

### Performance

- Use `useMemo` for expensive calculations
- Implement pagination for large lists
- Debounce search inputs
- Cache API responses when appropriate

### Keyboard Shortcuts

```typescript
<ActionPanel>
  <Action.OpenInBrowser url={url} />
  <Action.CopyToClipboard
    content={text}
    shortcut={{ modifiers: ["cmd"], key: "c" }}
  />
  <Action
    title="Refresh"
    onAction={refresh}
    shortcut={{ modifiers: ["cmd"], key: "r" }}
  />
</ActionPanel>
```

## Resources

- [Raycast API Documentation](https://developers.raycast.com/api-reference)
- [Raycast Extension Examples](https://github.com/raycast/extensions)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks Guide](https://react.dev/reference/react)

## Troubleshooting

### Extension not showing in Raycast

1. Check if development mode is active: `npm run dev`
2. Verify package.json has correct structure
3. Check for TypeScript errors in terminal

### Build errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check TypeScript errors
npx tsc --noEmit
```

### Hot reload not working

1. Restart development mode
2. Check terminal for errors
3. Restart Raycast app

## Getting Help

- Open an issue on GitHub
- Check Raycast Slack community
- Review official Raycast documentation
