# Banana Image Generator

A Directus interface extension that allows users to generate images using Google's Gemini API (Nano Banana) and save them directly to Directus.

## Overview

This extension provides a custom interface for file fields in Directus, enabling users to generate images on-demand using AI prompts. The generated images are automatically uploaded to Directus and associated with the field.

## Features

- 🎨 Generate images using text prompts via Google Gemini API
- 📤 Automatic upload to Directus file storage
- 🔄 Real-time preview of generated images
- 💾 Seamless integration with Directus file fields
- ⚡ Built with Vue 3 and TypeScript

## Requirements

- Directus ^10.10.0
- Google Gemini API key
- Node.js (for development)

## Installation

1. Clone or download this extension to your Directus extensions directory:

   ```
   extensions/interfaces/banana-image-generator/
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Build the extension:

   ```bash
   npm run build
   ```

4. Restart your Directus instance to load the extension.

## Configuration

1. In Directus, navigate to your collection settings
2. Select a file field (UUID type)
3. Change the interface to "Banana Image Generator"
4. Configure the interface options:
   - **Gemini API Key**: Enter your Google Gemini API key

## Usage

1. Navigate to an item with a field using the Banana Image Generator interface
2. Enter a text prompt describing the image you want to generate
3. Click "Generate Image"
4. The generated image will be automatically saved to Directus and displayed in the interface
5. The file ID will be stored in the field value

## Development

### Available Scripts

- `npm run build` - Build the extension for production
- `npm run dev` - Build the extension in watch mode (development)
- `npm run link` - Link the extension for local development
- `npm run validate` - Validate the extension configuration

### Project Structure

```
banana-image-generator/
├── src/
│   ├── index.ts          # Extension definition and configuration
│   ├── interface.vue     # Main interface component
│   └── shims.d.ts        # TypeScript type definitions
├── dist/                 # Built extension files
├── package.json
└── tsconfig.json
```

## API Details

This extension uses the Google Gemini API with the `gemini-2.5-flash-image` model to generate images. The generated images are:

- Received as base64-encoded data
- Converted to Blob format
- Uploaded to Directus via the `/files` endpoint
- Automatically associated with the field

## Dependencies

- `@directus/extensions-sdk`: ^17.0.3
- `@google/genai`: ^1.32.0
- `vue`: ^3.5.25
- `typescript`: ^5.9.3

## License

This extension is provided as-is. Please ensure you comply with Google's Gemini API terms of service when using this extension.

## Support

For issues or questions, please refer to:

- [Directus Extensions Documentation](https://docs.directus.io/extensions/)
- [Google Gemini API Documentation](https://ai.google.dev/docs)
