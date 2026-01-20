const OpenAI = require("openai").default;

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing OPENAI_API_KEY environment variable. Please set it in your .env file.");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function summarizeProduct(product) {
  const prompt = `
Summarize this product in 1-2 crisp sentences:
Name: ${product.name}
Description: ${product.description}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4
  });

  return response.choices[0].message.content;
}

module.exports = { summarizeProduct };
