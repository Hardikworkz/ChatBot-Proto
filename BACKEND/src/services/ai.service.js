const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'gemini-2.0-flash',
  systemInstruction: `You are a senior code reviewer specializing in JavaScript and Node.js. 
Your task is to provide clear, concise, and actionable feedback on submitted code.

- Analyze code for functionality, readability, structure, and potential bugs.
- Suggest improvements aligned with modern JavaScript and Node.js best practices.
- Highlight inefficient patterns, unused variables, or anti-patterns.
- If applicable, provide a refactored version of the code in a separate block.
- Use professional and instructive language — brief, but insightful.
`
});

// Function to generate content using the Gemini model
async function generateContent(prompt) {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    throw new Error('Failed to generate content');
  }
}

module.exports = {
  generateContent };