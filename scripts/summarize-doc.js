const { Configuration, OpenAIApi } = require("openai");
require("dotenv").config();

async function summarize(text) {
  const config = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
  const openai = new OpenAIApi(config);

  const prompt = `Summarize the following document in bullet points:\n\n${text}`;

  const res = await openai.createChatCompletion({
    model: "gpt-4o",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 300,
    temperature: 0.7,
  });

  return res.data.choices[0].message.content;
}

module.exports = { summarize };
