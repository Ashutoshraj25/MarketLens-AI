import axios from 'axios';

// Using relative path so Vite proxy routes it to http://localhost:5000
const API_URL = '/api/research';

export const analyzeCompany = async (companyName) => {
  const response = await axios.post(API_URL, { companyName });
  return response.data;
};

export const getResearchHistory = async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data;
};

export const getResearchById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};
