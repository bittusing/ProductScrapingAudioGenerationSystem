const fs = require("fs");
const { ElevenLabsClient } = require("elevenlabs");

if (!process.env.ELEVENLABS_API_KEY) {
  throw new Error("Missing ELEVENLABS_API_KEY environment variable. Please set it in your .env file.");
}

const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY
});

async function generateAudio(text, fileName) {
  const filePath = `./audio/${fileName}`;
  
  // Use convertAsStream for streaming audio response
  const audioStream = await client.textToSpeech.convertAsStream("21m00Tcm4TlvDq8ikWAM", {
    text: text,
    model_id: "eleven_monolingual_v1"
  });

  const writeStream = fs.createWriteStream(filePath);

  // Convert Web ReadableStream to Node.js stream and pipe
  const reader = audioStream.getReader();
  const decoder = new TextDecoder();

  return new Promise(async (resolve, reject) => {
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          writeStream.end();
          break;
        }
        // Handle Uint8Array chunks
        if (value instanceof Uint8Array) {
          writeStream.write(Buffer.from(value));
        } else {
          writeStream.write(value);
        }
      }
      writeStream.on("finish", resolve);
      writeStream.on("error", reject);
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { generateAudio };
