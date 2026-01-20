const axios = require("axios");
const cheerio = require("cheerio");

const BASE_URL = "https://books.toscrape.com/catalogue/page-1.html";

async function scrapeProducts(limit = 5) {
  const { data } = await axios.get(BASE_URL);
  const $ = cheerio.load(data);

  const products = [];
  //  console.log("scraping products", $('h3 a').attr('title').length);
  $(".product_pod").slice(0, limit).each((_, el) => {
    const name = $(el).find("h3 a").attr("title");
    const description = "A popular book available on Books to Scrape.";

    products.push({ name, description });
  });

  return products;
}

module.exports = { scrapeProducts };
