# 🔧 How to Enable Gemini API (Step-by-Step)

## The Problem
You're getting "No Gemini models available" because the **Generative Language API** needs to be enabled in Google Cloud Console.

## ✅ Solution (5 minutes)

### Step 1: Find Your Google Cloud Project

1. Go to: https://aistudio.google.com/app/apikey
2. Click on your API key
3. Note the **Project name** shown (e.g., "My Project 12345")

### Step 2: Enable Generative Language API

1. Go to: https://console.cloud.google.com/
2. **IMPORTANT**: At the top, click the project dropdown
3. Select the **SAME project** that your API key belongs to (from Step 1)
4. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
5. Click **"ENABLE"** button
6. Wait 1-2 minutes for activation

### Step 3: Verify It's Enabled

1. Go to: https://console.cloud.google.com/apis/library
2. Search for "Generative Language API"
3. You should see it listed with status "Enabled" ✅

### Step 4: Test Your API Key

Run this test:
```bash
cd server
node -e "require('dotenv').config(); const {GoogleGenerativeAI} = require('@google/generative-ai'); const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY); const model = ai.getGenerativeModel({model: 'gemini-pro'}); model.generateContent('Hello').then(r => console.log('✅ SUCCESS:', r.response.text())).catch(e => console.error('❌ ERROR:', e.message))"
```

If you see "✅ SUCCESS", the API is working!

---

## 🎯 Alternative: Use Mock Data for Demo

If you can't enable the API right now, the app **still works** with mock data!

The app automatically falls back to mock responses when Gemini API is not available. You can:

1. **Demo all features** - They'll use realistic mock data
2. **Show the UI** - Everything looks the same
3. **Explain to judges** - "This uses Google Gemini API (currently using mock data for demo)"

The mock data is designed to look realistic and demonstrate all features.

---

## 🔍 Troubleshooting

### "API not found" or "404"
- Make sure you're enabling **"Generative Language API"** (not just "Gemini API")
- Check that you're in the correct Google Cloud project

### "Permission denied" or "403"
- Your API key might not have the right permissions
- Try creating a new API key from: https://aistudio.google.com/app/apikey

### "Quota exceeded"
- You've hit the free tier limit
- Wait a few hours or upgrade your plan

---

## 💡 Quick Test

After enabling, restart your server and try generating a project. You should see:
```
✅ Successfully used model: gemini-1.5-flash
```

Instead of the error message.




