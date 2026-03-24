import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI('AIzaSyCWkKQJDjtFUUydFXBH0oQ8qLWmBBOjZJA');
const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
try {
  const result = await model.generateContent('You are an expert assistant for the Tamil Nadu Government Schemes Portal (TN-Scheme Connect). A citizen is searching for: "Kalaignar Magalir Urimai Thittam". Provide detailed, structured information about relevant government schemes in English. Include: Scheme Name, Objective, Eligibility Criteria, Benefits, How to Apply. Format the response using Markdown so it is easy to read. Be concise but informative.');
  console.log('SUCCESS:', result.response.text());
} catch (error) {
  console.error('ERROR:', error);
}
