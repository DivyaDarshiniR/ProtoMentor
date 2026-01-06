const express = require('express');
const router = express.Router();
const { getTextModel, isConfigured, genAI } = require('../config/gemini');
const {
  buildProjectIdeationPrompt,
  buildDesignExplanationPrompt
} = require('../utils/promptBuilder');

// Feature 1: AI Project Ideation Engine
router.post('/ideate', async (req, res) => {
  try {
    const { projectIdea, budget, skillLevel, components } = req.body;

    if (!projectIdea || !budget || !skillLevel) {
      return res.status(400).json({
        error: 'Missing required fields: projectIdea, budget, skillLevel'
      });
    }

    if (!isConfigured) {
      // Mock response for demo
      return res.json({
        success: true,
        data: {
          refinedDescription: `A ${projectIdea} project designed for ${skillLevel} level students with a budget of ₹${budget}.`,
          learningObjectives: [
            'Understand basic circuit connections',
            'Practice safe handling of electronic components',
            'Learn how to test and debug hardware projects'
          ],
          difficultyRating: skillLevel === 'beginner' ? 3 : skillLevel === 'intermediate' ? 6 : 8,
          difficultyJustification: `Appropriate for ${skillLevel} level students`,
          estimatedTime: {
            planning: '2 hours',
            procurement: '3 hours',
            assembly: '4 hours',
            testing: '2 hours',
            total: '11 hours'
          },
          designLogic: 'This project demonstrates fundamental engineering principles in a practical way.'
        },
        rawText: 'Mock response - Gemini API not configured'
      });
    }

    const prompt = buildProjectIdeationPrompt(
      projectIdea,
      budget,
      skillLevel,
      components || []
    );

    let model, result, response, text;
    
    // Try multiple models if one fails
    const modelsToTry = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'gemini-1.0-pro'];
    let lastError = null;
    
    for (const modelName of modelsToTry) {
      try {
        model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(prompt);
        response = await result.response;
        text = response.text();
        console.log(`✅ Successfully used model: ${modelName}`);
        break; // Success, exit loop
      } catch (error) {
        lastError = error;
        if (error.message && error.message.includes('404')) {
          console.log(`⚠️  Model ${modelName} not available, trying next...`);
          continue; // Try next model
        }
        // Other errors, break and throw
        throw error;
      }
    }
    
    // If we get here and no text, all models failed - use mock data
    if (!text) {
      if (lastError && lastError.message && lastError.message.includes('404')) {
        console.warn('⚠️  All Gemini models failed (404). Using mock data for demo.');
        // Return mock data instead of error so the app still works
        const mockData = {
          refinedDescription: `A ${projectIdea} project designed for ${skillLevel} level students with a budget of ₹${budget}. This project will help you learn practical engineering skills while building something useful.`,
          learningObjectives: [
            'Understand basic circuit connections and component functions',
            'Practice safe handling of electronic components',
            'Learn how to test and debug hardware projects',
            'Develop problem-solving skills through hands-on building',
            'Gain experience with project planning and execution'
          ],
          difficultyRating: skillLevel === 'beginner' ? 3 : skillLevel === 'intermediate' ? 6 : 8,
          difficultyJustification: `This project is rated ${skillLevel === 'beginner' ? '3/10 (Beginner-friendly)' : skillLevel === 'intermediate' ? '6/10 (Moderate complexity)' : '8/10 (Advanced)'} because it requires ${skillLevel === 'beginner' ? 'basic soldering and simple circuit connections' : skillLevel === 'intermediate' ? 'intermediate understanding of electronics and some programming' : 'advanced knowledge of electronics, programming, and system design'}.`,
          estimatedTime: {
            planning: '2-3 hours',
            procurement: '3-4 hours',
            assembly: '4-6 hours',
            testing: '2-3 hours',
            total: '11-16 hours'
          },
          designLogic: `The design follows a modular approach where each component serves a specific function. The system works by ${projectIdea.toLowerCase().includes('solar') ? 'converting solar energy to electrical power' : projectIdea.toLowerCase().includes('water') ? 'detecting water levels using sensors' : 'processing input signals and producing desired outputs'}. This approach makes troubleshooting easier and allows for incremental testing.`
        };
        
        return res.json({
          success: true,
          data: mockData,
          rawText: 'Mock response - Gemini API not available. Enable Generative Language API to use real AI.',
          note: 'This is mock data. Enable Generative Language API for real AI responses.'
        });
      }
      throw lastError || new Error('Failed to generate content');
    }

    // Try to parse JSON from response
    let parsedResponse;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text.trim();
      parsedResponse = JSON.parse(jsonText);
    } catch (e) {
      // If not JSON, return as text
      parsedResponse = { rawResponse: text };
    }

    res.json({
      success: true,
      data: parsedResponse,
      rawText: text
    });
  } catch (error) {
    console.error('Gemini ideation error:', error);
    res.status(500).json({
      error: 'Failed to generate project ideation',
      message: error.message
    });
  }
});

// Feature 2: AI Design & Explanation Engine
router.post('/explain-design', async (req, res) => {
  try {
    const { projectDescription, skillLevel } = req.body;

    if (!projectDescription || !skillLevel) {
      return res.status(400).json({
        error: 'Missing required fields: projectDescription, skillLevel'
      });
    }

    if (!isConfigured) {
      return res.json({
        success: true,
        explanation: `Design explanation for ${projectDescription} at ${skillLevel} level.\n\nThis project consists of functional blocks that work together to achieve the desired outcome.`
      });
    }

    const prompt = buildDesignExplanationPrompt(projectDescription, skillLevel);

    // Try multiple models
    const modelsToTry = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro', 'gemini-1.0-pro'];
    let result, response, text;
    let lastError = null;
    
    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(prompt);
        response = await result.response;
        text = response.text();
        break;
      } catch (error) {
        lastError = error;
        if (error.message && error.message.includes('404')) {
          console.log(`⚠️  Model ${modelName} not available, trying next...`);
          continue;
        }
        throw error;
      }
    }
    
    if (!text) {
      if (lastError && lastError.message && lastError.message.includes('404')) {
        console.warn('⚠️  All Gemini models failed (404). Using mock explanation.');
        const mockExplanation = `Design Explanation for: ${projectDescription}

FUNCTIONAL BLOCKS:
This project consists of several key functional blocks:
1. Power Supply Block - Provides stable voltage to all components
2. Input/Sensor Block - Detects environmental conditions or user input
3. Processing Block - Processes signals and makes decisions
4. Output/Actuator Block - Produces the desired physical output

LOGICAL FLOW:
Input → Processing → Output
The system continuously monitors inputs, processes the information, and responds accordingly.

COMPONENT EXPLANATION:
Each component is carefully selected for its specific role in the system. Changes to component values will affect performance characteristics.

DESIGN DECISIONS:
This design prioritizes reliability and ease of assembly, making it suitable for ${skillLevel} level students.`;

        return res.json({
          success: true,
          explanation: mockExplanation,
          note: 'Mock explanation - Enable Generative Language API for real AI responses.'
        });
      }
      if (lastError && lastError.message && lastError.message.includes('404')) {
        throw new Error('No Gemini models available. Enable Generative AI API in Google Cloud Console.');
      }
      throw lastError || new Error('Failed to generate explanation');
    }

    res.json({
      success: true,
      explanation: text
    });
  } catch (error) {
    console.error('Gemini design explanation error:', error);
    res.status(500).json({
      error: 'Failed to generate design explanation',
      message: error.message
    });
  }
});

module.exports = router;

