# Quick Links Extension

A Raycast extension for quickly accessing your frequently used links, organized by category.

## Features

- 📁 **Organized by Categories**: Browse links grouped by category
- 🔍 **Quick Search**: Search across all links with keywords
- ⚡ **Fast Access**: Open links directly from Raycast
- 📋 **Copy URLs**: Quickly copy link URLs to clipboard
- 🔄 **Auto-reload**: Automatically picks up changes to links.json

## Commands

### Quick Links
Browse all your links organized by category.

### Search Links
Search across all links using keywords.

## Configuration

Edit `/quick-links/links.json` to add, remove, or modify your quick links.

### Adding a New Link

```json
{
  "name": "Link Name",
  "url": "https://example.com",
  "description": "What this link is for",
  "keywords": ["keyword1", "keyword2"]
}
```

### Adding a New Category

```json
{
  "name": "Category Name",
  "icon": "🎯",
  "links": [
    // Your links here
  ]
}
```

## Usage

1. Open Raycast
2. Type "Quick Links" or "Search Links"
3. Browse or search for your link
4. Press Enter to open in browser
5. Or press Cmd+C to copy the URL

## Shortcuts

- `Enter` - Open link in browser
- `Cmd+C` - Copy URL to clipboard
- `Cmd+R` - Reload links from configuration

## Development

```bash
# Install dependencies
npm install

# Start development mode
npm run dev

# Build extension
npm run build
```
