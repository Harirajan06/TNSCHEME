// Using Groq API (OpenAI-compatible) through environment variables
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_BASE_URL = import.meta.env.VITE_GROQ_BASE_URL;
const MODEL = import.meta.env.VITE_GROQ_MODEL;

const callOpenRouter = async (prompt) => {
  const response = await fetch(GROQ_BASE_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenRouter error: ${err}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
};

export const searchSchemeDetails = async (query, language = 'en') => {
  try {
    const prompt = `
      You are an expert assistant for the Tamil Nadu Government Schemes Portal (TN-Scheme Connect). 
      A citizen is searching for: "${query}".
      Provide detailed, structured information about relevant government schemes in ${language === 'en' ? 'English' : 'Tamil'}.
      Include:
      - Scheme Name
      - Objective
      - Eligibility Criteria
      - Benefits
      - How to Apply
      - Source: At the end, add a "---" divider and a short plain-text instruction telling the user which official Tamil Nadu government website to visit for more information or to apply (e.g. "For more details, visit: tnschemes.tn.gov.in" or the specific department site). Do NOT use a hyperlink — write the website name as plain text only.
      Format the response using Markdown so it's easy to read. Be concise but informative.
    `;

    return await callOpenRouter(prompt);
  } catch (error) {
    console.error("Error fetching from OpenRouter:", error);
    throw new Error("Failed to fetch scheme details. Please try again later.");
  }
};

export const fetchSchemesByFilter = async (departments, community, language = 'en') => {
  try {
    const prompt = `
      You are an expert for the Tamil Nadu Government Schemes Portal.
      A user is looking for schemes with the following filters:
      Departments: ${departments.length > 0 ? departments.join(', ') : 'Any'}
      Community: ${community && community !== 'All Communities' && community !== 'அனைத்து சமூகங்களும்' ? community : 'Any'}
      
      Provide a JSON array of exactly 6 relevant government schemes in ${language === 'en' ? 'English' : 'Tamil'}.
      The output must strictly be a raw JSON array. Do NOT wrap it in Markdown code blocks (like \`\`\`json). Do NOT include any other text before or after the array.
      Each object in the array must have the following string properties:
      - "title": Scheme Name
      - "category": Very short category (e.g. HEALTHCARE, EDUCATION)
      - "benefit": Extremely short summary of benefit (e.g. 5L Cover, 1000/month)
    `;

    const text = (await callOpenRouter(prompt)).trim();
    const jsonString = text.replace(/^```[a-z]*\s*/i, '').replace(/\s*```$/i, '');
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error fetching filters from OpenRouter:", error);
    throw new Error("Failed to fetch filtered schemes.");
  }
};

export const fetchSchemesByWizard = async (age, gender, occupation, income, language = 'en') => {
  try {
    const genderInstruction = gender && (gender.toLowerCase() === 'male' || gender.toLowerCase() === 'ஆண்')
      ? 'The user is MALE. You MUST NOT include any schemes that are exclusively for women (e.g. Magalir Urimai, women empowerment schemes, schemes with "women" or "magalir" in the name). Only include schemes open to men or all genders.'
      : gender && (gender.toLowerCase() === 'female' || gender.toLowerCase() === 'பெண்')
        ? 'The user is FEMALE. Prioritize schemes available to women. You may include general schemes as well.'
        : 'Include schemes open to all genders.';

    const prompt = `
      You are a strict eligibility-matching expert for the Tamil Nadu Government Schemes Portal (TN-Scheme Connect).
      A citizen has provided the following profile:
      - Age Group: ${age || 'Not specified'}
      - Gender: ${gender || 'Not specified'}
      - Occupation / Employment: ${occupation || 'Not specified'}
      - Monthly Income: ${income || 'Not specified'}

      STRICT RULES you MUST follow:
      1. ${genderInstruction}
      2. Only include schemes where the citizen's occupation matches the eligibility (e.g. if Farmer, prioritise agriculture schemes; if Student, prioritise education schemes).
      3. Only include schemes whose income eligibility matches the given income level.
      4. Every scheme in the list MUST be a real Tamil Nadu government scheme.
      5. Do NOT repeat the same scheme type twice.

      Provide a JSON array of exactly 6 schemes in ${language === 'en' ? 'English' : 'Tamil'} that best match ALL the above criteria.
      The output must strictly be a raw JSON array. Do NOT wrap it in Markdown code blocks. Do NOT include any other text before or after the array.
      Each object must have these string properties:
      - "title": Exact scheme name
      - "category": Very short category (e.g. HEALTHCARE, EDUCATION, AGRICULTURE, HOUSING)
      - "benefit": Extremely short summary of benefit (e.g. Rs.5L Cover, Rs.1000/month)
    `;

    const text = (await callOpenRouter(prompt)).trim();
    const jsonString = text.replace(/^```[a-z]*\s*/i, '').replace(/\s*```$/i, '');
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error fetching wizard schemes from OpenRouter:', error);
    throw new Error('Failed to fetch schemes from wizard.');
  }
};
