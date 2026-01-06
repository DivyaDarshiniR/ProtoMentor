const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables FIRST
dotenv.config();

const geminiRoutes = require('./routes/gemini');
const projectRoutes = require('./routes/projects');
const validationRoutes = require('./routes/validation');
const sourcingRoutes = require('./routes/sourcing');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.use('/api/gemini', geminiRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/validation', validationRoutes);
app.use('/api/sourcing', sourcingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'ProtoMentor API is running',
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

app.listen(PORT, () => {
  console.log(`🚀 ProtoMentor API server running on port ${PORT}`);
  if (process.env.GEMINI_API_KEY) {
    console.log(`✅ Gemini API key detected (length=${process.env.GEMINI_API_KEY.length})`);
  } else {
    console.log(`⚠️  GEMINI_API_KEY not set - some features will use mock data`);
  }
});




