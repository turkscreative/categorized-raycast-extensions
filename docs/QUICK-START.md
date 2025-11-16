# Quick Start Guide

Get up and running with your Raycast extension development workflow in minutes!

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Quick Links Extension

```bash
cd extensions/quick-links
npm install
npm run dev
```

Now open Raycast and type "Quick Links" to see your quick links!

### 3. Create Your First Extension

```bash
node scripts/create-extension.js
```

Follow the prompts to create a new extension, then:

```bash
cd extensions/your-extension-name
npm install
npm run dev
```

## 📱 Using Quick Links

### Access Links from Raycast

1. Open Raycast (Cmd+Space or Option+Space)
2. Type "Quick Links" - browse by category
3. Or type "Search Links" - search all links
4. Select a link and press Enter to open
5. Or press Cmd+C to copy the URL

### Add Your Own Links

Edit `quick-links/links.json`:

```json
{
  "categories": [
    {
      "name": "Your Category",
      "icon": "🎯",
      "links": [
        {
          "name": "Link Name",
          "url": "https://example.com",
          "description": "What this link does",
          "keywords": ["search", "terms"]
        }
      ]
    }
  ]
}
```

Then run:
```bash
npm run update-links
```

## 🛠️ Common Tasks

### Create a New Extension

```bash
# Interactive creation
node scripts/create-extension.js

# Or copy template manually
cp -r templates/extension-template extensions/my-extension
cd extensions/my-extension
npm install
```

### Develop an Extension

```bash
cd extensions/my-extension
npm run dev        # Start development mode
npm run lint       # Check for issues
npm run build      # Build for production
```

### Validate Everything

```bash
npm run validate   # Validate all extensions
npm run lint       # Lint all code
```

## 📚 Project Structure

```
categorized-raycast-extensions/
├── extensions/              # Your custom extensions
│   └── quick-links/        # Quick links extension (pre-built)
├── quick-links/            # Quick links configuration
│   └── links.json         # Edit this to add links
├── templates/              # Extension templates
│   └── extension-template/ # Copy this to create new extensions
├── scripts/                # Automation scripts
│   ├── create-extension.js # Create new extension
│   ├── validate-extensions.js # Validate extensions
│   └── update-quick-links.js # Update links
├── docs/                   # Documentation
│   ├── DEVELOPMENT.md     # Full development guide
│   └── QUICK-START.md     # This file
└── .github/workflows/      # GitHub Actions automation
```

## 🤖 Automation

The repository includes GitHub Actions that automatically:

- **Validate** extensions on every push
- **Update** quick links daily at 2 AM UTC
- **Check** for outdated dependencies
- **Publish** extensions on demand

### Manual Triggers

Go to GitHub → Actions → Select workflow → Run workflow

## 💡 Example Extensions to Build

### Simple Extensions
- **Clipboard Manager**: Save and access clipboard history
- **Color Picker**: Quick color conversion tools
- **Unit Converter**: Convert units quickly

### Medium Complexity
- **GitHub Quick Actions**: Create issues, PRs from Raycast
- **Notion Quick Capture**: Add notes to Notion
- **Calendar Quick Add**: Add events to your calendar

### Advanced
- **AI Assistant**: Integration with GPT/Claude
- **Database Query**: Quick database lookups
- **Multi-service Search**: Search across multiple platforms

## 🎯 Next Steps

1. **Customize Quick Links**: Add your frequently used URLs
2. **Build Your First Extension**: Use the template to create something useful
3. **Read Full Docs**: Check out `docs/DEVELOPMENT.md` for in-depth guide
4. **Explore Examples**: Look at the `quick-links` extension source code
5. **Set Up Automation**: Enable GitHub Actions for automatic updates

## 🆘 Need Help?

- 📖 **Full Guide**: See `docs/DEVELOPMENT.md`
- 🌐 **Raycast Docs**: https://developers.raycast.com
- 💬 **Issues**: Open an issue on GitHub
- 📚 **Examples**: Browse official Raycast extensions

## ⚡ Tips

1. **Keep Extensions Small**: One clear purpose per extension
2. **Use Keywords**: Make extensions easy to find
3. **Test Thoroughly**: Use development mode extensively
4. **Follow Conventions**: Use the template structure
5. **Document Well**: Future you will thank you!

---

Happy coding! 🎉 Start by trying out the Quick Links extension, then create your own!
