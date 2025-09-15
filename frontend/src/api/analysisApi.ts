import axios from 'axios';
import { AnalysisResponse, Comment } from '@/lib/types';
import { MOCK_ANALYSIS_RESPONSE } from './mockData';

const API_BASE_URL = 'http://127.0.0.1:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Set this to true to use mock data, false to hit the actual backend
const USE_MOCK_DATA = true;

export const analyzeComments = async (comments: Comment[]): Promise<AnalysisResponse> => {
  if (USE_MOCK_DATA) {
    console.log("Using mock data for analysis.");
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(MOCK_ANALYSIS_RESPONSE);
      }, 1000); // Simulate network delay
    });
  }

  try {
    const response = await apiClient.post('/analyze', { comments });
    return response.data;
  } catch (error) {
    console.error("Error calling analysis API:", error);
    // In a real app, you'd want more robust error handling
    throw error;
  }
};