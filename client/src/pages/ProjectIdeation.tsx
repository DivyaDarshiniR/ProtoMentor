import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import { ArrowBack, Lightbulb } from '@mui/icons-material';
import { ideateProject } from '../services/api';

const ProjectIdeation: React.FC = () => {
  const navigate = useNavigate();
  const [projectIdea, setProjectIdea] = useState('');
  const [budget, setBudget] = useState('');
  const [skillLevel, setSkillLevel] = useState('beginner');
  const [components, setComponents] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const componentsList = components
        .split(',')
        .map(c => c.trim())
        .filter(c => c.length > 0);

      const response = await ideateProject({
        projectIdea,
        budget: parseFloat(budget),
        skillLevel,
        components: componentsList.length > 0 ? componentsList : undefined,
      });

      setResult(response.data || response);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate project ideation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/')}
        sx={{ mb: 3 }}
      >
        Back to Home
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" mb={3}>
          <Lightbulb sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
          <Typography variant="h4" component="h1">
            AI Project Ideation Engine
          </Typography>
        </Box>

        <Typography variant="body1" color="text.secondary" paragraph>
          Tell us your project idea, budget, and skill level. Our AI will generate a
          comprehensive project plan tailored to your needs.
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Project Idea"
            placeholder="e.g., Solar-powered fan, Water level alarm, Smart buzzer system"
            value={projectIdea}
            onChange={(e) => setProjectIdea(e.target.value)}
            required
            multiline
            rows={3}
            sx={{ mb: 3 }}
          />

          <Box display="flex" gap={2} mb={3}>
            <TextField
              label="Budget (₹)"
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
              sx={{ flex: 1 }}
            />
            <FormControl sx={{ flex: 1 }}>
              <InputLabel>Skill Level</InputLabel>
              <Select
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value)}
                label="Skill Level"
              >
                <MenuItem value="beginner">Beginner</MenuItem>
                <MenuItem value="intermediate">Intermediate</MenuItem>
                <MenuItem value="advanced">Advanced</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <TextField
            fullWidth
            label="Available Components (optional, comma-separated)"
            placeholder="e.g., Arduino Uno, LED, Resistor 220Ω, Motor"
            value={components}
            onChange={(e) => setComponents(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            sx={{
              py: 1.5,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate Project Plan'}
          </Button>
        </form>

        {error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Box mt={4}>
            <Typography variant="h5" gutterBottom>
              Generated Project Plan
            </Typography>

            {result.refinedDescription && (
              <Paper sx={{ p: 3, mb: 2, bgcolor: '#f5f5f5' }}>
                <Typography variant="h6" gutterBottom>
                  Refined Description
                </Typography>
                <Typography variant="body1">{result.refinedDescription}</Typography>
              </Paper>
            )}

            {result.learningObjectives && (
              <Paper sx={{ p: 3, mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Learning Objectives
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {result.learningObjectives.map((obj: string, idx: number) => (
                    <Chip key={idx} label={obj} color="primary" />
                  ))}
                </Box>
              </Paper>
            )}

            {result.difficultyRating && (
              <Paper sx={{ p: 3, mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Difficulty Rating: {result.difficultyRating}/10
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {result.difficultyJustification}
                </Typography>
              </Paper>
            )}

            {result.estimatedTime && (
              <Paper sx={{ p: 3, mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Estimated Build Time
                </Typography>
                <Typography variant="body2">
                  Total: {result.estimatedTime.total}
                </Typography>
              </Paper>
            )}

            {result.designLogic && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Design Logic
                </Typography>
                <Typography variant="body1">{result.designLogic}</Typography>
              </Paper>
            )}

            {result.rawResponse && !result.refinedDescription && (
              <Paper sx={{ p: 3, mt: 2 }}>
                <Typography variant="body1" style={{ whiteSpace: 'pre-wrap' }}>
                  {result.rawResponse}
                </Typography>
              </Paper>
            )}

            <Box mt={3} display="flex" gap={2}>
              <Button
                variant="outlined"
                onClick={() => navigate('/design', { state: { projectDescription: result.refinedDescription || projectIdea, skillLevel } })}
              >
                View Design Explanation
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate('/build', { state: { projectDescription: result.refinedDescription || projectIdea, skillLevel } })}
              >
                Get Build Guide
              </Button>
            </Box>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default ProjectIdeation;




