import axios from 'axios';
import API_BASE_URL from '../config/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Feature 1: Project Ideation
export const ideateProject = async (data: {
  projectIdea: string;
  budget: number;
  skillLevel: string;
  components?: string[];
}) => {
  const response = await api.post('/gemini/ideate', data);
  return response.data;
};

// Feature 2: Design Explanation
export const explainDesign = async (data: {
  projectDescription: string;
  skillLevel: string;
}) => {
  const response = await api.post('/gemini/explain-design', data);
  return response.data;
};

// Feature 3: BOM Generation
export const generateBOM = async (data: {
  projectDescription: string;
  budget: number;
  skillLevel: string;
}) => {
  const response = await api.post('/projects/generate-bom', data);
  return response.data;
};

// Feature 4: Component Sourcing
export const findVendors = async (data: {
  components: string[];
  location?: string;
}) => {
  const response = await api.post('/sourcing/find-vendors', data);
  return response.data;
};

// Feature 5: Build Guide
export const generateBuildGuide = async (data: {
  projectDescription: string;
  components: string[];
  skillLevel: string;
}) => {
  const response = await api.post('/projects/generate-build-guide', data);
  return response.data;
};

// Feature 6: Circuit Validation
export const validateCircuit = async (
  imageFile: File,
  projectDescription: string,
  skillLevel: string
) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('projectDescription', projectDescription);
  formData.append('skillLevel', skillLevel);

  const response = await api.post('/validation/analyze-circuit', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Save project
export const saveProject = async (data: {
  userId: string;
  projectData: any;
}) => {
  const response = await api.post('/projects/save', data);
  return response.data;
};

// Get user projects
export const getUserProjects = async (userId: string) => {
  const response = await api.get(`/projects/user/${userId}`);
  return response.data;
};




