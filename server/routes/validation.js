const express = require('express');
const router = express.Router();
const { getVisionModel, isConfigured } = require('../config/gemini');
const { buildValidationPrompt } = require('../utils/promptBuilder');
const multer = require('multer');

// Configure multer for image uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Feature 6: Visual Validation (WOW FEATURE)
router.post('/analyze-circuit', upload.single('image'), async (req, res) => {
  try {
    const { projectDescription, skillLevel } = req.body;
    const imageFile = req.file;

    if (!imageFile) {
      return res.status(400).json({
        error: 'No image file provided'
      });
    }

    if (!projectDescription || !skillLevel) {
      return res.status(400).json({
        error: 'Missing required fields: projectDescription, skillLevel'
      });
    }

    if (!isConfigured) {
      return res.json({
        success: true,
        analysis: `Mock analysis for ${projectDescription}:\n\nOverall: Circuit looks good!\n\nWiring: Most connections appear correct.\n\nSuggestions: Double-check power connections.`,
        imageProcessed: false
      });
    }

    // Convert image to base64
    const imageBase64 = imageFile.buffer.toString('base64');
    const imageMimeType = imageFile.mimetype;

    // Get vision model
    const model = getVisionModel();
    const prompt = buildValidationPrompt(projectDescription, skillLevel);

    // Use Gemini Vision to analyze the image
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: imageMimeType
        }
      }
    ]);

    const response = await result.response;
    const analysis = response.text();

    res.json({
      success: true,
      analysis,
      imageProcessed: true
    });
  } catch (error) {
    console.error('Circuit validation error:', error);
    res.status(500).json({
      error: 'Failed to analyze circuit',
      message: error.message
    });
  }
});

module.exports = router;




