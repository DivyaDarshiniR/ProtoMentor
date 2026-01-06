const express = require('express');
const router = express.Router();
const { getTextModel, isConfigured } = require('../config/gemini');
const { buildBOMPrompt, buildBuildGuidePrompt } = require('../utils/promptBuilder');
const { db } = require('../config/firebase');

// Feature 3: BOM Generator
router.post('/generate-bom', async (req, res) => {
  try {
    const { projectDescription, budget, skillLevel } = req.body;

    if (!projectDescription || !budget || !skillLevel) {
      return res.status(400).json({
        error: 'Missing required fields: projectDescription, budget, skillLevel'
      });
    }

    if (!isConfigured) {
      // Mock BOM
      return res.json({
        success: true,
        bom: {
          components: [
            {
              name: 'Arduino Uno',
              specifications: '5V, 16MHz',
              quantity: 1,
              costPerUnit: 300,
              totalCost: 300,
              alternatives: ['Arduino Nano'],
              purpose: 'Main microcontroller'
            }
          ],
          tools: ['Breadboard', 'Jumper wires', 'USB cable'],
          safetyEquipment: [],
          optionalEnhancements: [],
          totalEstimatedCost: 500
        }
      });
    }

    const model = getTextModel();
    const prompt = buildBOMPrompt(projectDescription, budget, skillLevel);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON
    let bomData;
    try {
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text.trim();
      bomData = JSON.parse(jsonText);
    } catch (e) {
      bomData = { rawResponse: text };
    }

    res.json({
      success: true,
      bom: bomData
    });
  } catch (error) {
    console.error('BOM generation error:', error);
    res.status(500).json({
      error: 'Failed to generate BOM',
      message: error.message
    });
  }
});

// Feature 5: Step-by-Step Build Guide
router.post('/generate-build-guide', async (req, res) => {
  try {
    const { projectDescription, components, skillLevel } = req.body;

    if (!projectDescription || !components || !skillLevel) {
      return res.status(400).json({
        error: 'Missing required fields: projectDescription, components, skillLevel'
      });
    }

    if (!isConfigured) {
      return res.json({
        success: true,
        guide: {
          preBuildChecklist: ['Verify all components', 'Prepare workspace'],
          assemblySteps: [
            { step: 1, description: 'Connect power supply', why: 'Power must be connected first' },
            { step: 2, description: 'Connect main components', why: 'Build the core circuit' }
          ],
          testingCheckpoints: 'Test after each major section',
          troubleshootingGuide: 'Check connections if not working'
        }
      });
    }

    const model = getTextModel();
    const prompt = buildBuildGuidePrompt(
      projectDescription,
      Array.isArray(components) ? components : [components],
      skillLevel
    );

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON
    let guideData;
    try {
      const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : text.trim();
      guideData = JSON.parse(jsonText);
    } catch (e) {
      guideData = { rawResponse: text };
    }

    res.json({
      success: true,
      guide: guideData
    });
  } catch (error) {
    console.error('Build guide generation error:', error);
    res.status(500).json({
      error: 'Failed to generate build guide',
      message: error.message
    });
  }
});

// Save project to Firestore
router.post('/save', async (req, res) => {
  try {
    const { userId, projectData } = req.body;

    if (!userId || !projectData) {
      return res.status(400).json({
        error: 'Missing required fields: userId, projectData'
      });
    }

    if (!db) {
      return res.status(503).json({
        error: 'Firebase not configured'
      });
    }

    const projectRef = db.collection('projects').doc();
    await projectRef.set({
      userId,
      ...projectData,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.json({
      success: true,
      projectId: projectRef.id
    });
  } catch (error) {
    console.error('Save project error:', error);
    res.status(500).json({
      error: 'Failed to save project',
      message: error.message
    });
  }
});

// Get user projects
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    if (!db) {
      return res.status(503).json({
        error: 'Firebase not configured'
      });
    }

    const projectsSnapshot = await db
      .collection('projects')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();

    const projects = [];
    projectsSnapshot.forEach(doc => {
      projects.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      projects
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      error: 'Failed to fetch projects',
      message: error.message
    });
  }
});

module.exports = router;




