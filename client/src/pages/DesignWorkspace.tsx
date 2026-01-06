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
} from '@mui/material';
import { ArrowBack, Science } from '@mui/icons-material';
import { explainDesign, generateBOM, findVendors } from '../services/api';

const DesignWorkspace: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [projectDescription, setProjectDescription] = useState(
    location.state?.projectDescription || ''
  );
  const [skillLevel, setSkillLevel] = useState(
    location.state?.skillLevel || 'beginner'
  );
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [bom, setBom] = useState<any>(null);
  const [vendors, setVendors] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'explanation' | 'bom' | 'sourcing'>('explanation');

  useEffect(() => {
    if (projectDescription && skillLevel) {
      handleGetExplanation();
    }
  }, []);

  const handleGetExplanation = async () => {
    if (!projectDescription) {
      setError('Please enter a project description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await explainDesign({ projectDescription, skillLevel });
      setExplanation(response.explanation || response.rawText || '');
      setActiveTab('explanation');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate design explanation');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateBOM = async () => {
    if (!projectDescription) {
      setError('Please enter a project description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await generateBOM({
        projectDescription,
        budget: 1000,
        skillLevel,
      });
      setBom(response.bom);
      setActiveTab('bom');

      // Auto-fetch vendors if components are available
      if (response.bom?.components) {
        const componentNames = response.bom.components.map((c: any) => c.name);
        try {
          const vendorResponse = await findVendors({ components: componentNames });
          setVendors(vendorResponse.vendors || []);
        } catch (err) {
          console.error('Failed to fetch vendors:', err);
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate BOM');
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
          <Science sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
          <Typography variant="h4" component="h1">
            AI Design Workspace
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

        <Box display="flex" gap={2} mb={3}>
          <Button
            variant={activeTab === 'explanation' ? 'contained' : 'outlined'}
            onClick={handleGetExplanation}
            disabled={loading}
          >
            Get Design Explanation
          </Button>
          <Button
            variant={activeTab === 'bom' ? 'contained' : 'outlined'}
            onClick={handleGenerateBOM}
            disabled={loading}
          >
            Generate BOM
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading && (
          <Box textAlign="center" py={4}>
            <CircularProgress />
            <Typography variant="body2" color="text.secondary" mt={2}>
              AI is analyzing your project...
            </Typography>
          </Box>
        )}

        {!loading && explanation && activeTab === 'explanation' && (
          <Paper sx={{ p: 3, bgcolor: '#f5f5f5', maxHeight: '600px', overflow: 'auto' }}>
            <Typography
              variant="body1"
              style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}
            >
              {explanation}
            </Typography>
          </Paper>
        )}

        {!loading && bom && activeTab === 'bom' && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Bill of Materials
            </Typography>
            {bom.components && (
              <Paper sx={{ p: 3, mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Components
                </Typography>
                {bom.components.map((comp: any, idx: number) => (
                  <Box key={idx} sx={{ mb: 2, p: 2, bgcolor: '#fff', borderRadius: 1 }}>
                    <Typography variant="body1" fontWeight="bold">
                      {comp.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {comp.specifications}
                    </Typography>
                    <Typography variant="body2">
                      Quantity: {comp.quantity} | Cost: ₹{comp.totalCost || comp.costPerUnit}
                    </Typography>
                    {comp.purpose && (
                      <Typography variant="body2" color="text.secondary" mt={1}>
                        Purpose: {comp.purpose}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Paper>
            )}
            {bom.totalEstimatedCost && (
              <Typography variant="h6" gutterBottom>
                Total Estimated Cost: ₹{bom.totalEstimatedCost}
              </Typography>
            )}

            {vendors.length > 0 && (
              <Box mt={3}>
                <Typography variant="h6" gutterBottom>
                  Component Sourcing (Powered by Google Maps/Places API)
                </Typography>
                {vendors.map((vendor, idx) => (
                  <Paper key={idx} sx={{ p: 2, mb: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {vendor.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {vendor.address}
                    </Typography>
                    {vendor.rating && (
                      <Typography variant="body2">Rating: {vendor.rating} ⭐</Typography>
                    )}
                    {vendor.estimatedDistance && (
                      <Typography variant="body2">Distance: {vendor.estimatedDistance}</Typography>
                    )}
                  </Paper>
                ))}
              </Box>
            )}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default DesignWorkspace;




