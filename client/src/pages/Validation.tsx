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
} from '@mui/material';
import { ArrowBack, ImageSearch, CloudUpload } from '@mui/icons-material';
import { validateCircuit } from '../services/api';

const Validation: React.FC = () => {
  const navigate = useNavigate();
  const [projectDescription, setProjectDescription] = useState('');
  const [skillLevel, setSkillLevel] = useState('beginner');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [error, setError] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile || !projectDescription) {
      setError('Please select an image and enter project description');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis('');

    try {
      const response = await validateCircuit(selectedFile, projectDescription, skillLevel);
      setAnalysis(response.analysis || '');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to analyze circuit');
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
          <ImageSearch sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
          <Typography variant="h4" component="h1">
            Visual Circuit Validation
          </Typography>
        </Box>

        <Typography variant="body1" color="text.secondary" paragraph>
          Upload a photo of your circuit or project. Our AI will analyze it using Google Gemini Vision
          to check wiring correctness, component placement, and provide feedback.
        </Typography>

        <Box mb={3}>
          <TextField
            fullWidth
            label="Project Description"
            placeholder="Describe what you're building (e.g., Solar-powered fan, Water level alarm)"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            multiline
            rows={2}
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

        <Box mb={3}>
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="circuit-image-upload"
            type="file"
            onChange={handleFileSelect}
          />
          <label htmlFor="circuit-image-upload">
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUpload />}
              sx={{ mb: 2 }}
            >
              Select Circuit Image
            </Button>
          </label>
          {preview && (
            <Box mt={2}>
              <img
                src={preview}
                alt="Circuit preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '400px',
                  borderRadius: '8px',
                  border: '2px solid #667eea',
                }}
              />
            </Box>
          )}
        </Box>

        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={handleSubmit}
          disabled={loading || !selectedFile || !projectDescription}
          sx={{
            mb: 3,
            py: 1.5,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={24} color="inherit" sx={{ mr: 2 }} />
              Analyzing with Gemini Vision...
            </>
          ) : (
            'Analyze Circuit'
          )}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {analysis && (
          <Paper sx={{ p: 3, bgcolor: '#f5f5f5' }}>
            <Typography variant="h6" gutterBottom>
              AI Analysis Results
            </Typography>
            <Typography
              variant="body1"
              style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}
            >
              {analysis}
            </Typography>
          </Paper>
        )}

        <Box mt={4} p={2} bgcolor="#e3f2fd" borderRadius={1}>
          <Typography variant="body2" color="text.secondary">
            <strong>Powered by Google Gemini Vision:</strong> This feature uses multimodal AI to
            understand your circuit image and provide intelligent feedback on wiring, component
            placement, and potential issues.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Validation;




