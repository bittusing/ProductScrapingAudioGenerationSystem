const dotenv = require('./config/dotenv.config.js');
dotenv.config();

const fs = require('fs-extra');
const express = require('express'); 
const { scrapeProducts } = require('./scraper/productScraper.js');
const { saveProducts, loadProducts } = require('./storage/productStore.js');
const { summarizeProduct } = require('./ai/openaiSummary.js');
const { generateAudio } = require('./ai/elevenLabsTTS.js');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World');
});

async function run() {
    console.log("🚀 Starting execution flow...");
    
    // Ensure audio directory exists
    await fs.ensureDir("./audio");
    
    // Step 1: Scrape products from website
    const scrapedProducts = await scrapeProducts(5);
    await saveProducts(scrapedProducts);
    
    // Step 2: Load products from storage
    const products = await loadProducts();
    
    // Step 3: Generate summaries and audio for each product
    console.log("\n📝 Generating summaries and audio for products...\n");
    for (let i = 0; i < products.length; i++) {
        console.log(`Processing Product ${i + 1}: ${products[i].name}`);
        
        // Generate AI summary
        const summary = await summarizeProduct(products[i]);
        console.log(`Summary: ${summary}`);
        
        // Generate audio file
        await generateAudio(summary, `product-${i + 1}.mp3`);
        console.log(`✅ Audio generated: product-${i + 1}.mp3\n`);
    }
    
    console.log("✅ Process completed. All summaries and audio files generated.");
}

run().catch(console.error);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
