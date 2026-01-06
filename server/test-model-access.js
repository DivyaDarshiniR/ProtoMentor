// Test script to find which Gemini models your API key can access
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error('❌ GEMINI_API_KEY not found in .env file');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

const modelsToTest = [
  'gemini-1.5-flash',
  'gemini-1.5-pro',
  'gemini-pro',
  'gemini-1.0-pro',
  'gemini-1.5-flash-latest',
  'gemini-pro-vision'
];

console.log('🧪 Testing Gemini model access...\n');
console.log(`API Key prefix: ${API_KEY.substring(0, 8)}...\n`);

let workingModel = null;

for (const modelName of modelsToTest) {
  try {
    console.log(`Testing: ${modelName}...`);
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent('Say hello');
    const text = await result.response.text();
    
    console.log(`✅ ${modelName} WORKS!`);
    console.log(`   Response: ${text.substring(0, 50)}...\n`);
    
    if (!workingModel) {
      workingModel = modelName;
    }
  } catch (error) {
    const errorMsg = error.message || error.toString();
    if (errorMsg.includes('404')) {
      console.log(`❌ ${modelName}: Not found (404)\n`);
    } else if (errorMsg.includes('403')) {
      console.log(`❌ ${modelName}: Permission denied (403)\n`);
    } else {
      console.log(`❌ ${modelName}: ${errorMsg.split('\n')[0]}\n`);
    }
  }
}

if (workingModel) {
  console.log(`\n✅ Found working model: ${workingModel}`);
  console.log(`\n💡 Update server/config/gemini.js to use: ${workingModel}`);
  console.log(`   Or the code will auto-detect it on next run.`);
} else {
  console.log('\n❌ No working models found.');
  console.log('\n🔧 Possible solutions:');
  console.log('1. Enable Generative AI API: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
  console.log('2. Check API key permissions');
  console.log('3. Try creating a new API key from: https://aistudio.google.com/app/apikey');
}




