import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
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
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import { ArrowBack, Build } from '@mui/icons-material';
import { generateBuildGuide } from '../services/api';

const BuildGuide: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [projectDescription, setProjectDescription] = useState(
    location.state?.projectDescription || ''
  );
  const [components, setComponents] = useState('');
  const [skillLevel, setSkillLevel] = useState(
    location.state?.skillLevel || 'beginner'
  );
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<any>(null);
  const [error, setError] = useState('');

  const handleGenerateGuide = async () => {
    if (!projectDescription || !components) {
      setError('Please enter project description and components');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const componentsList = components.split(',').map(c => c.trim()).filter(c => c.length > 0);
      const response = await generateBuildGuide({
        projectDescription,
        components: componentsList,
        skillLevel,
      });

      setGuide(response.guide || response);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate build guide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/')}
        sx={{ mb: 3 }}
      >
        Back to Home
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" mb={3}>
          <Build sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
          <Typography variant="h4" component="h1">
            Step-by-Step Build Guide
          </Typography>
        </Box>

        <Box mb={3}>
          <TextField
            fullWidth
            label="Project Description"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Components (comma-separated)"
            placeholder="e.g., Arduino Uno, LED, Resistor 220Ω, Motor, Battery"
            value={components}
            onChange={(e) => setComponents(e.target.value)}
            sx={{ mb: 2 }}
          />
          <FormControl sx={{ minWidth: 200 }}>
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

        <Button
          variant="contained"
          size="large"
          onClick={handleGenerateGuide}
          disabled={loading}
          sx={{
            mb: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Generate Build Guide'}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading && (
          <Box textAlign="center" py={4}>
            <CircularProgress />
            <Typography variant="body2" color="text.secondary" mt={2}>
              AI is creating your personalized build guide...
            </Typography>
          </Box>
        )}

        {!loading && guide && (
          <Box>
            {guide.rawResponse ? (
              <Paper sx={{ p: 3, bgcolor: '#f5f5f5', maxHeight: '600px', overflow: 'auto' }}>
                <Typography variant="body1" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                  {guide.rawResponse}
                </Typography>
              </Paper>
            ) : (
              <>
                {guide.preBuildChecklist && (
                  <Paper sx={{ p: 3, mb: 3, bgcolor: '#e3f2fd' }}>
                    <Typography variant="h6" gutterBottom>
                      Pre-Build Checklist
                    </Typography>
                    {Array.isArray(guide.preBuildChecklist) ? (
                      <ul>
                        {guide.preBuildChecklist.map((item: string, idx: number) => (
                          <li key={idx}>
                            <Typography variant="body1">{item}</Typography>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Typography variant="body1">{guide.preBuildChecklist}</Typography>
                    )}
                  </Paper>
                )}

                {guide.assemblySteps && (
                  <Box mb={3}>
                    <Typography variant="h6" gutterBottom>
                      Assembly Steps
                    </Typography>
                    <Stepper orientation="vertical">
                      {guide.assemblySteps.map((step: any, idx: number) => (
                        <Step key={idx} active>
                          <StepLabel>Step {idx + 1}</StepLabel>
                          <StepContent>
                            <Typography variant="body1">{step.description || step}</Typography>
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </Box>
                )}

                {guide.testingCheckpoints && (
                  <Paper sx={{ p: 3, mb: 3 }}>
                    <Typography variant="h6" gutterBottom>
                      Testing Checkpoints
                    </Typography>
                    <Typography variant="body1" style={{ whiteSpace: 'pre-wrap' }}>
                      {typeof guide.testingCheckpoints === 'string'
                        ? guide.testingCheckpoints
                        : JSON.stringify(guide.testingCheckpoints, null, 2)}
                    </Typography>
                  </Paper>
                )}

                {guide.troubleshootingGuide && (
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom>
                      Troubleshooting Guide
                    </Typography>
                    <Typography variant="body1" style={{ whiteSpace: 'pre-wrap' }}>
                      {typeof guide.troubleshootingGuide === 'string'
                        ? guide.troubleshootingGuide
                        : JSON.stringify(guide.troubleshootingGuide, null, 2)}
                    </Typography>
                  </Paper>
                )}
              </>
            )}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default BuildGuide;




