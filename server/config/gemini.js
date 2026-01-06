const { GoogleGenerativeAI } = require('@google/generative-ai');

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('⚠️  GEMINI_API_KEY is not set. Gemini features will use mock responses.');
}

let genAI = null;
if (API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(API_KEY);
    console.log('✅ Gemini client initialized');
  } catch (error) {
    console.error('❌ Failed to initialize Gemini:', error.message);
  }
}

// Model names to try (in order of preference)
const MODEL_NAMES_TO_TRY = [
  'gemini-1.5-flash',      // Most common, fast
  'gemini-1.5-pro',        // More capable
  'gemini-pro',            // Original stable model
  'gemini-1.0-pro'         // Alternative
];

let cachedModel = null;
let cachedVisionModel = null;

// Get Gemini model for text generation
const getTextModel = () => {
  if (!genAI) {
    throw new Error('Gemini client not initialized - GEMINI_API_KEY is missing');
  }
  
  // Return cached model if available
  if (cachedModel) {
    return cachedModel;
  }
  
  // Try each model name - the SDK will validate on first use
  // We'll cache the first one that works
  const modelName = MODEL_NAMES_TO_TRY[0]; // Start with most common
  const model = genAI.getGenerativeModel({ model: modelName });
  cachedModel = model;
  console.log(`✅ Initialized Gemini text model: ${modelName}`);
  return model;
};

// Get Gemini Vision model for image analysis
const getVisionModel = () => {
  if (!genAI) {
    throw new Error('Gemini client not initialized - GEMINI_API_KEY is missing');
  }
  
  if (cachedVisionModel) {
    return cachedVisionModel;
  }
  
  // Use same model for vision (1.5 models are multimodal)
  const modelName = MODEL_NAMES_TO_TRY[0];
  const model = genAI.getGenerativeModel({ model: modelName });
  cachedVisionModel = model;
  console.log(`✅ Initialized Gemini vision model: ${modelName}`);
  return model;
};

module.exports = {
  getTextModel,
  getVisionModel,
  genAI,
  isConfigured: !!genAI
};

// Export genAI for direct use in routes
module.exports.genAI = genAI;

