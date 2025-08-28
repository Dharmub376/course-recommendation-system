import axios from 'axios';
import { QuestionnaireData } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API functions
export const apiService = {
  // Courses
  getCourses: async (params?: any) => {
    const response = await api.get('/courses', { params });
    return response.data;
  },

  getCourse: async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  getCourseTags: async () => {
    const response = await api.get('/courses/meta/tags');
    return response.data;
  },

  // Recommendations
  generateRecommendation: async (questionnaire: QuestionnaireData) => {
    const response = await api.post('/recommendations/generate', { questionnaire });
    return response.data;
  },

  getMyRecommendations: async () => {
    const response = await api.get('/recommendations/my-recommendations');
    return response.data;
  },

  getRecommendation: async (id: string) => {
    const response = await api.get(`/recommendations/${id}`);
    return response.data;
  },

  addRecommendationFeedback: async (id: string, feedback: any) => {
    const response = await api.post(`/recommendations/${id}/feedback`, feedback);
    return response.data;
  },

  // User
  getUserStats: async () => {
    const response = await api.get('/users/stats');
    return response.data;
  },

  updateProfile: async (profileData: any) => {
    const response = await api.put('/users/profile', profileData);
    return response.data;
  },
};

export default api;