import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import HomePage from './pages/HomePage';
import ProjectIdeation from './pages/ProjectIdeation';
import DesignWorkspace from './pages/DesignWorkspace';
import BuildGuide from './pages/BuildGuide';
import Validation from './pages/Validation';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ideate" element={<ProjectIdeation />} />
          <Route path="/design" element={<DesignWorkspace />} />
          <Route path="/build" element={<BuildGuide />} />
          <Route path="/validate" element={<Validation />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

