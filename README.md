# Product Scraping & Audio Generation System

A Node.js application that scrapes product information from websites, generates AI-powered summaries, and converts them into high-quality audio files using text-to-speech technology.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [How to Run](#how-to-run)
- [Website Scraped](#website-scraped)
- [Design Choices](#design-choices)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

---

## Overview

This project demonstrates a complete automation pipeline that:
1. **Web Scraping**: Extracts product information from e-commerce websites
2. **Data Storage**: Saves scraped data in JSON format
3. **AI Summarization**: Uses OpenAI GPT models to generate concise product summaries
4. **Audio Generation**: Converts text summaries into natural-sounding audio files using ElevenLabs TTS
5. **Web Server**: Provides a REST API endpoint using Express.js

---

## Features

- ✅ Web scraping with Axios and Cheerio
- ✅ JSON-based data persistence
- ✅ AI-powered text summarization using OpenAI GPT-4o-mini
- ✅ High-quality text-to-speech conversion using ElevenLabs
- ✅ Express.js web server
- ✅ Environment-based configuration
- ✅ Modular architecture for easy maintenance

---

## Prerequisites

Before running this project, ensure you have:

- **Node.js** (v14 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js)
- **OpenAI API Key** - [Get API Key](https://platform.openai.com/api-keys)
- **ElevenLabs API Key** - [Get API Key](https://elevenlabs.io/)

---

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env` file in the `config/` directory
   - Add your API keys:
     ```env
     OPENAI_API_KEY=your_openai_api_key_here
     ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
     PORT=9000
     ```

---

## Configuration

### Environment Variables

Create `config/.env` file with the following variables:

```env
# OpenAI API Configuration
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx

# ElevenLabs API Configuration
ELEVENLABS_API_KEY=sk_xxxxxxxxxxxxxxxxxxxxx

# Server Port (optional, defaults to 3000)
PORT=9000
```

**⚠️ Important**: Never commit your `.env` file to version control. It's already included in `.gitignore`.

---

## How to Run

### Method 1: Using npm start (with nodemon)

```bash
npm start
```

This will start the server with auto-reload on file changes.

### Method 2: Using Node.js directly

```bash
node index.js
```

### What Happens When You Run:

1. **Environment Setup**: Loads environment variables from `config/.env`
2. **Server Start**: Express server starts on the configured port (default: 9000)
3. **Scraping**: Fetches product data from the target website
4. **Storage**: Saves products to `data/products.json`
5. **Processing**: For each product:
   - Generates AI summary using OpenAI
   - Creates audio file using ElevenLabs TTS
   - Saves audio to `audio/` directory
6. **Completion**: Displays success message with generated files

### Output Files:

- **Products Data**: `data/products.json`
- **Audio Files**: `audio/product-1.mp3`, `audio/product-2.mp3`, etc.

---

## Website Scraped

### Primary Website: **Books to Scrape**

**URL**: `https://books.toscrape.com/catalogue/page-1.html`

**Why This Website?**
- ✅ Designed for scraping practice
- ✅ No anti-bot protection
- ✅ Consistent HTML structure
- ✅ Legal and ethical to scrape
- ✅ Perfect for learning web scraping

**What We Scrape:**
- Product names (book titles)
- Product descriptions
- Product listings from the catalog page

**Scraping Details:**
- **Selector Used**: `.product_pod` - Main product container
- **Data Extracted**: Book title from `h3 a` element's `title` attribute
- **Limit**: Default 5 products (configurable)

### Alternative Website (Commented):

The code includes a commented alternative URL for Flipkart (55" 4K TVs), demonstrating flexibility to scrape different e-commerce sites.

---

## Design Choices

### 1. **Modular Architecture**

**Decision**: Separate modules for each functionality
- `scraper/` - Web scraping logic
- `storage/` - Data persistence
- `ai/` - AI processing (summarization & TTS)
- `config/` - Configuration management

**Rationale**:
- ✅ **Separation of Concerns**: Each module has a single responsibility
- ✅ **Maintainability**: Easy to update individual components
- ✅ **Testability**: Can test modules independently
- ✅ **Reusability**: Modules can be used in other projects
- ✅ **Scalability**: Easy to add new features

### 2. **CommonJS Modules**

**Decision**: Used `require`/`module.exports` instead of ES modules

**Rationale**:
- ✅ Better compatibility with some Node.js libraries
- ✅ No need for `.mjs` extension or `"type": "module"` configuration
- ✅ Works seamlessly with all dependencies

### 3. **JSON File Storage**

**Decision**: File-based storage instead of database

**Rationale**:
- ✅ **Simplicity**: No database setup required
- ✅ **Portability**: Easy to backup and transfer
- ✅ **Human-readable**: Easy to inspect and debug
- ✅ **Sufficient**: For small to medium datasets
- ⚠️ **Trade-off**: For production with large datasets, consider MongoDB or PostgreSQL

### 4. **Axios for HTTP Requests**

**Decision**: Axios instead of native `fetch`

**Rationale**:
- ✅ **Better Error Handling**: Automatic error throwing for HTTP errors
- ✅ **Automatic JSON Parsing**: Response data automatically parsed
- ✅ **Request/Response Interceptors**: Middleware-like functionality
- ✅ **Better TypeScript Support**: Enhanced type definitions
- ✅ **Universal**: Works in both Node.js and browsers

### 5. **Cheerio for HTML Parsing**

**Decision**: Cheerio instead of other HTML parsers

**Rationale**:
- ✅ **jQuery-like Syntax**: Familiar API, easy to learn
- ✅ **Fast**: Uses `htmlparser2` internally (very fast)
- ✅ **Server-side**: No browser needed
- ✅ **Memory Efficient**: Doesn't create full DOM tree
- ✅ **CSS Selectors**: Powerful element selection

### 6. **fs-extra for File Operations**

**Decision**: fs-extra instead of native `fs`

**Rationale**:
- ✅ **Promise Support**: Native `fs` uses callbacks, fs-extra provides promises
- ✅ **Extra Utilities**: `ensureDir()`, `writeJson()`, `readJson()` methods
- ✅ **Better DX**: More intuitive API
- ✅ **Recursive Operations**: Automatic directory creation

### 7. **Environment Variables**

**Decision**: dotenv for configuration management

**Rationale**:
- ✅ **Security**: API keys not hardcoded in source code
- ✅ **Flexibility**: Different configs for different environments
- ✅ **Best Practice**: Industry standard approach
- ✅ **Deployment**: Easy to configure in production

### 8. **OpenAI GPT-4o-mini**

**Decision**: GPT-4o-mini instead of GPT-4 or GPT-3.5

**Rationale**:
- ✅ **Cost-effective**: Cheaper than GPT-4
- ✅ **Fast**: Quick response times
- ✅ **Quality**: Good enough for summarization tasks
- ✅ **Optimized**: Designed for simple, fast tasks

### 9. **ElevenLabs for TTS**

**Decision**: ElevenLabs instead of other TTS services

**Rationale**:
- ✅ **Natural Voices**: Very human-like, not robotic
- ✅ **High Quality**: Better than most TTS services
- ✅ **Streaming Support**: Real-time audio generation
- ✅ **Multiple Voices**: Various voice options available

### 10. **Streaming for Audio Generation**

**Decision**: Streaming instead of loading entire file in memory

**Rationale**:
- ✅ **Memory Efficient**: Can handle large audio files
- ✅ **Faster**: Processing can start while downloading
- ✅ **Scalable**: Better for production environments
- ⚠️ **Complexity**: Requires Web Streams to Node.js Streams conversion

### 11. **Express.js for Web Server**

**Decision**: Express.js framework

**Rationale**:
- ✅ **Industry Standard**: Most popular Node.js framework
- ✅ **Lightweight**: Minimal overhead
- ✅ **Middleware Support**: Easy to add functionality
- ✅ **Large Ecosystem**: Many plugins available
- ✅ **RESTful API**: Easy to build APIs

---

## Project Structure

```
task/
├── config/
│   ├── dotenv.config.js    # Environment variables loader
│   └── .env                # Environment variables (not in git)
├── scraper/
│   └── productScraper.js   # Web scraping logic
├── storage/
│   └── productStore.js     # File-based storage operations
├── ai/
│   ├── openaiSummary.js    # AI-powered summarization
│   └── elevenLabsTTS.js    # Text-to-speech conversion
├── data/
│   └── products.json       # Stored product data
├── audio/                  # Generated audio files
├── index.js                # Main entry point & server
├── package.json            # Dependencies & scripts
├── README.md               # This file
├── PROJECT_DOCUMENTATION.md # Detailed technical documentation
└── QUICK_REFERENCE.md      # Quick reference guide
```

---

## Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | v14+ | Runtime environment |
| **Express** | ^5.2.1 | Web server framework |
| **Axios** | ^1.13.2 | HTTP client for web scraping |
| **Cheerio** | ^1.1.2 | HTML parsing and manipulation |
| **fs-extra** | ^11.3.3 | Enhanced file system operations |
| **dotenv** | ^17.2.3 | Environment variable management |
| **OpenAI SDK** | ^6.16.0 | AI text summarization |
| **ElevenLabs SDK** | ^1.59.0 | Text-to-speech conversion |

---

## API Endpoints

### GET `/`

**Description**: Health check endpoint

**Response**:
```
Hello World
```

**Example**:
```bash
curl http://localhost:9000/
```

---

## Troubleshooting

### Issue: "Missing OPENAI_API_KEY environment variable"

**Solution**: 
- Ensure `config/.env` file exists
- Check that `OPENAI_API_KEY` is set correctly
- Verify the API key is valid

### Issue: "Missing ELEVENLABS_API_KEY environment variable"

**Solution**:
- Ensure `config/.env` file exists
- Check that `ELEVENLABS_API_KEY` is set correctly
- Verify the API key is valid

### Issue: "Cannot find module" errors

**Solution**:
```bash
npm install
```

### Issue: Port already in use

**Solution**:
- Change `PORT` in `config/.env` to a different port
- Or stop the process using the port

### Issue: Scraping fails

**Solution**:
- Check internet connection
- Verify the website URL is accessible
- Check if website structure has changed (selectors may need update)

### Issue: Audio generation fails

**Solution**:
- Verify ElevenLabs API key is valid
- Check API quota/credits
- Ensure sufficient API credits available

---

## Performance

- **Scraping**: ~2-3 seconds for 5 products
- **Summarization**: ~3-5 seconds per product (API dependent)
- **Audio Generation**: ~2-4 seconds per product (API dependent)
- **Total**: ~30-60 seconds for 5 products

---

## Cost Considerations

- **OpenAI API**: ~$0.15 per 1M tokens (GPT-4o-mini)
- **ElevenLabs API**: ~$0.30 per 1000 characters
- **Estimated Cost**: ~$0.01-0.02 per product

---

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Queue system for parallel processing
- [ ] Caching layer (Redis)
- [ ] Error recovery and retry logic
- [ ] Progress tracking API
- [ ] Web UI dashboard
- [ ] Scheduled jobs (cron)
- [ ] Multiple website support
- [ ] Rate limiting
- [ ] Logging and monitoring

---

## License

ISC

---

## Author

[Your Name]

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## Support

For issues and questions, please open an issue on GitHub.

---

**Last Updated**: January 2025
