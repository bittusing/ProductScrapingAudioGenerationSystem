const fs = require("fs-extra");

const FILE_PATH = "./data/products.json";

async function saveProducts(products) {
  await fs.ensureDir("./data");
  await fs.writeJson(FILE_PATH, products, { spaces: 2 });
}

async function loadProducts() {
  console.log('loadProducts')
  return fs.readJson(FILE_PATH);
}

module.exports = { saveProducts, loadProducts };
