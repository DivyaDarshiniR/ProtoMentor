import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  Lightbulb,
  Build,
  Science,
  ImageSearch,
} from '@mui/icons-material';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'AI Project Ideation',
      description: 'Get AI-powered project ideas tailored to your skill level and budget',
      icon: <Lightbulb sx={{ fontSize: 60, color: '#667eea' }} />,
      route: '/ideate',
    },
    {
      title: 'Design Workspace',
      description: 'Understand your project design with AI explanations',
      icon: <Science sx={{ fontSize: 60, color: '#667eea' }} />,
      route: '/design',
    },
    {
      title: 'Build Guide',
      description: 'Step-by-step instructions to build your project',
      icon: <Build sx={{ fontSize: 60, color: '#667eea' }} />,
      route: '/build',
    },
    {
      title: 'Visual Validation',
      description: 'Upload circuit photos for AI-powered validation',
      icon: <ImageSearch sx={{ fontSize: 60, color: '#667eea' }} />,
      route: '/validate',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box textAlign="center" mb={6}>
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
          }}
        >
          ProtoMentor
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          AI-Powered Engineering Mentor
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          Co-design, plan, and build physical mini-projects with the power of Google Gemini AI.
          From solar-powered fans to smart IoT systems, we help you bring your ideas to life.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/ideate')}
          sx={{
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          Start Your Project
        </Button>
      </Box>

      <Grid container spacing={4} mt={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
              onClick={() => navigate(feature.route)}
            >
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Box mb={2}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box mt={8} textAlign="center">
        <Typography variant="h6" gutterBottom>
          Powered by Google Technologies
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Google Gemini AI • Firebase • Google Cloud Functions • Google Vision
        </Typography>
      </Box>
    </Container>
  );
};

export default HomePage;

