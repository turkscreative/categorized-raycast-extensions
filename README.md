# Raycast Extensions Hub

> **Your personal Raycast extension development workspace with automation, quick links, and a comprehensive catalog of 1500+ extensions**

[![Validate Extensions](https://github.com/turkscreative/categorized-raycast-extensions/workflows/Validate%20Extensions/badge.svg)](https://github.com/turkscreative/categorized-raycast-extensions/actions)
[![Auto Update](https://github.com/turkscreative/categorized-raycast-extensions/workflows/Auto%20Update/badge.svg)](https://github.com/turkscreative/categorized-raycast-extensions/actions)

| ❤️ Love this repository? |
| :--- |
| [Consider donating money for the kids battling cancer charity](https://rejestracja.maratonwarszawski.com/pl/charity/18405) |

## 🚀 What's This?

This repository serves **three purposes**:

1. **📚 Extension Discovery**: Browse 1,513 categorized Raycast extensions ([View List](EXTENSIONS-LIST.md))
2. **🛠️ Development Platform**: Build and manage your own Raycast extensions
3. **⚡ Quick Links Hub**: Access frequently used URLs directly from Raycast

## ✨ Features

### 🎯 Quick Links Extension (Pre-built!)
- Access your frequently used links from Raycast
- Organized by customizable categories
- Fast keyword search across all links
- Auto-updates daily via GitHub Actions

### 🔧 Extension Development Toolkit
- **Template System**: Create new extensions in seconds
- **GitHub Actions**: Automated validation, testing, and updates
- **Scripts**: Validation, linting, and publishing helpers
- **Documentation**: Comprehensive guides for every skill level

### 📖 Categorized Extension Directory
- 1,513 extensions organized into 19 categories
- Easy navigation and discovery
- Links to official Raycast store
- Regularly updated

## 🎬 Quick Start

### 1️⃣ Install & Setup (2 minutes)

```bash
# Clone the repository
git clone https://github.com/turkscreative/categorized-raycast-extensions.git
cd categorized-raycast-extensions

# Install dependencies
npm install

# Set up the Quick Links extension
cd extensions/quick-links
npm install
npm run dev
```

Now open Raycast and type "Quick Links"! 🎉

### 2️⃣ Customize Your Quick Links

Edit `quick-links/links.json` to add your favorite URLs:

```json
{
  "categories": [
    {
      "name": "My Favorites",
      "icon": "⭐",
      "links": [
        {
          "name": "GitHub Dashboard",
          "url": "https://github.com/dashboard",
          "description": "My GitHub dashboard",
          "keywords": ["github", "code"]
        }
      ]
    }
  ]
}
```

Then update: `npm run update-links`

### 3️⃣ Create Your First Extension

```bash
# Interactive extension creator
node scripts/create-extension.js

# Follow the prompts, then:
cd extensions/your-extension-name
npm install
npm run dev
```

📚 **[Read the Full Quick Start Guide →](docs/QUICK-START.md)**

## 📂 Repository Structure

```
categorized-raycast-extensions/
├── 📚 EXTENSIONS-LIST.md      # 1,513 categorized Raycast extensions
├── ⚡ extensions/
│   └── quick-links/           # Pre-built Quick Links extension
├── 🔗 quick-links/
│   └── links.json            # Your quick links configuration
├── 📝 templates/
│   └── extension-template/    # Template for new extensions
├── 🤖 .github/workflows/      # Automated workflows
│   ├── validate-extensions.yml
│   ├── auto-update.yml
│   └── publish-extension.yml
├── 🛠️ scripts/
│   ├── create-extension.js    # Create new extensions
│   ├── validate-extensions.js # Validate all extensions
│   └── update-quick-links.js  # Update quick links
└── 📖 docs/
    ├── QUICK-START.md         # Get started in 5 minutes
    └── DEVELOPMENT.md         # Complete development guide
```

## 🤖 GitHub Automation

This repository includes powerful automation:

### ✅ Automatic Validation
- Validates extension structure on every push
- Runs linting and builds
- Comments on pull requests

### 🔄 Daily Updates
- Auto-updates quick links at 2 AM UTC
- Sorts categories and links alphabetically
- Commits changes automatically

### 🚀 One-Click Publishing
- Validates before publishing
- Builds production-ready extensions
- Guides you through Raycast submission

**[View GitHub Actions →](https://github.com/turkscreative/categorized-raycast-extensions/actions)**

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Quick Start Guide](docs/QUICK-START.md) | Get up and running in 5 minutes |
| [Development Guide](docs/DEVELOPMENT.md) | Complete guide for building extensions |
| [Extensions List](EXTENSIONS-LIST.md) | Browse 1,513 categorized extensions |
| [Template README](templates/extension-template/README.md) | Extension template documentation |

## 🎯 Use Cases

### For Developers
- **Rapid Prototyping**: Create extensions from templates in seconds
- **Automated Testing**: CI/CD pipeline validates your code
- **Version Control**: Git-based workflow for all extensions
- **Easy Publishing**: Streamlined path to Raycast store

### For Power Users
- **Quick Links**: Access your favorite sites instantly
- **Customization**: Tailor extensions to your workflow
- **Discovery**: Browse categorized extension catalog
- **Self-Hosting**: Keep your extensions private or share selectively

### For Teams
- **Shared Links**: Team-wide quick access to resources
- **Custom Tools**: Build team-specific Raycast extensions
- **Automation**: GitHub Actions keep everything up to date
- **Documentation**: Built-in guides for onboarding

## 💡 Extension Ideas

Get started with these ideas:

**Beginner Level:**
- Clipboard history manager
- Color picker and converter
- Unit converter
- Quick notes to file

**Intermediate:**
- GitHub issue creator
- Notion quick capture
- Calendar event adder
- API status checker

**Advanced:**
- AI-powered search
- Multi-service integrations
- Database query tools
- Custom workflow automation

## 🗂️ Extension Categories

Browse extensions by category in [EXTENSIONS-LIST.md](EXTENSIONS-LIST.md):

- 🌟 New from Last Week (15)
- 💼 Business (95)
- 🚀 Productivity (149)
- 🎨 Design (100)
- 🎵 Audio, Video, Images (86)
- 📱 Social Media (45)
- 📚 Education (101)
- 🎭 Entertainment (66)
- 🌟 Lifestyle (37)
- 🔬 Science (15)
- 🤖 AI & ML (52)
- 📊 Data Analysis (18)
- ♿️ Accessibility (9)
- ⚙️ Automation (13)
- 🛠️ Utilities (166)
- 💻 Technology (169)
- 🌐 Browsers (30)
- 🔒 Security (62)
- 🛠️ Developer Tools (285)

**Total: 1,513 extensions**

## 🤝 Contributing

This repository welcomes contributions!

### Adding Extensions to the Catalog
- The catalog is curated from the [official Raycast repository](https://github.com/raycast/extensions)
- Open an issue to suggest category improvements

### Sharing Your Extensions
- Create your extension using this repository's tools
- Share your custom extensions via pull request
- Help improve the templates and documentation

### Improving Automation
- Enhance GitHub Actions workflows
- Add new helper scripts
- Improve validation logic

## 📜 Scripts Reference

```bash
# Extension Management
npm run validate              # Validate all extensions
npm run lint                  # Lint all code
npm run fix-lint             # Auto-fix linting issues
npm run build                # Build all extensions

# Quick Links
npm run update-links         # Update and sort quick links

# Development
node scripts/create-extension.js    # Create new extension interactively
```

## 🔗 Quick Links

- [Raycast Official Site](https://www.raycast.com/)
- [Raycast API Documentation](https://developers.raycast.com/)
- [Official Extensions Repository](https://github.com/raycast/extensions)
- [Raycast Store](https://www.raycast.com/store)
- [Developer Community](https://raycast.com/community)

## ⚠️ Disclaimer

This is an **unofficial** repository:
- Not affiliated with Raycast
- Extension catalog sourced from official repository
- Custom extensions are user-created
- Use at your own discretion

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

## 🙏 Acknowledgments

- **Raycast Team**: For creating an amazing platform
- **Extension Developers**: For the 1,513 extensions cataloged here
- **Community**: For suggestions and contributions

---

<div align="center">

**[Get Started](docs/QUICK-START.md)** • **[Browse Extensions](EXTENSIONS-LIST.md)** • **[Read Docs](docs/DEVELOPMENT.md)**

Made with ❤️ for the Raycast community

</div>
