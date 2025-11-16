# Extension Template

This is a template for creating new Raycast extensions.

## Getting Started

1. Copy this template to `extensions/your-extension-name`
2. Update `package.json` with your extension details:
   - `name`: Unique identifier (lowercase, dashes)
   - `title`: Display name in Raycast
   - `description`: What your extension does
   - `commands`: Define your extension commands
3. Update `src/index.tsx` with your extension logic
4. Add any additional source files to `src/`
5. Test locally: `npm run dev`
6. Build: `npm run build`

## File Structure

```
extension-name/
├── package.json          # Extension manifest and metadata
├── tsconfig.json         # TypeScript configuration
├── README.md             # Extension documentation
├── assets/               # Icons and images
│   └── command-icon.png
└── src/                  # Source code
    └── index.tsx         # Main command entry point
```

## Development

```bash
# Install dependencies
npm install

# Start development mode
npm run dev

# Lint code
npm run lint

# Fix linting issues
npm run fix-lint

# Build for production
npm run build
```

## Publishing

When ready to publish:

1. Ensure all tests pass
2. Update version in package.json
3. Run `npm run publish` or use the GitHub Actions workflow

## Resources

- [Raycast API Documentation](https://developers.raycast.com/api-reference)
- [Extension Guidelines](https://developers.raycast.com/basics/create-your-first-extension)
- [Publishing Guide](https://developers.raycast.com/basics/publish-an-extension)
