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
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Box 
        textAlign="center" 
        mb={8}
        sx={{
          animation: 'fadeInUp 0.8s ease-out',
          '@keyframes fadeInUp': {
            from: {
              opacity: 0,
              transform: 'translateY(30px)',
            },
            to: {
              opacity: 1,
              transform: 'translateY(0)',
            },
          },
        }}
      >
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 800,
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            letterSpacing: '-0.03em',
            textShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
          }}
        >
          ProtoMentor
        </Typography>
        <Typography 
          variant="h5" 
          sx={{ 
            color: '#e2e8f0',
            mb: 2,
            fontWeight: 500,
            letterSpacing: '0.02em',
          }}
        >
          AI-Powered Engineering Mentor
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#a0aec0',
            maxWidth: 700, 
            mx: 'auto', 
            mb: 5,
            fontSize: '1.1rem',
            lineHeight: 1.8,
          }}
        >
          Co-design, plan, and build physical mini-projects with the power of Google Gemini AI.
          From solar-powered fans to smart IoT systems, we help you bring your ideas to life.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/ideate')}
          sx={{
            px: 5,
            py: 1.8,
            fontSize: '1.15rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
            textTransform: 'none',
            fontWeight: 600,
            '&:hover': {
              background: 'linear-gradient(135deg, #5568d3 0%, #653a8f 100%)',
              transform: 'translateY(-3px)',
              boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
            },
          }}
        >
          Start Your Project →
        </Button>
      </Box>

      <Grid container spacing={4} mt={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                cursor: 'pointer',
                background: 'rgba(26, 31, 58, 0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(102, 126, 234, 0.2)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                  transform: 'scaleX(0)',
                  transition: 'transform 0.4s ease',
                },
                '&:hover': {
                  transform: 'translateY(-12px) scale(1.02)',
                  boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
                  borderColor: 'rgba(102, 126, 234, 0.5)',
                  '&::before': {
                    transform: 'scaleX(1)',
                  },
                },
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                '@keyframes fadeInUp': {
                  from: {
                    opacity: 0,
                    transform: 'translateY(30px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
              onClick={() => navigate(feature.route)}
            >
              <CardContent sx={{ textAlign: 'center', py: 5, px: 3 }}>
                <Box 
                  mb={3}
                  sx={{
                    display: 'inline-flex',
                    padding: 2,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1) rotate(5deg)',
                    },
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{
                    fontWeight: 600,
                    color: '#e2e8f0',
                    mb: 1.5,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{
                    color: '#a0aec0',
                    lineHeight: 1.6,
                  }}
                >
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box 
        mt={10} 
        textAlign="center"
        sx={{
          py: 4,
          background: 'rgba(26, 31, 58, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          border: '1px solid rgba(102, 126, 234, 0.3)',
        }}
      >
        <Typography 
          variant="h6" 
          gutterBottom
          sx={{
            color: '#e2e8f0',
            fontWeight: 600,
            mb: 1,
          }}
        >
          Powered by Google Technologies
        </Typography>
        <Typography 
          variant="body2" 
          sx={{
            color: '#a0aec0',
            fontSize: '0.95rem',
            letterSpacing: '0.05em',
          }}
        >
          Google Gemini AI • Firebase • Google Cloud Functions • Google Vision
        </Typography>
      </Box>
    </Container>
  );
};

export default HomePage;




