import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('chess_trainer_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    localStorage.setItem('chess_trainer_token', token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem('chess_trainer_token');
    delete api.defaults.headers.common.Authorization;
  }
};

export const login = async (username: string, password: string) => {
  const params = new URLSearchParams();
  params.append('username', username);
  params.append('password', password);
  return api.post('/auth/login', params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
};

export const register = async (user: { username: string; email: string; password: string }) => {
  return api.post('/auth/register', user);
};

export const getCurrentUser = async () => {
  return api.get('/auth/me');
};

export const uploadGame = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/games/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

export const getGames = async () => api.get('/games');
export const getGame = async (gameId: number) => api.get(`/games/${gameId}`);
export const getGameMoves = async (gameId: number) => api.get(`/games/${gameId}/moves`);
export const startGameAnalysis = async (gameId: number) => api.post(`/analysis/${gameId}/analyze`);
export const getGameAnalysis = async (gameId: number) => api.get(`/analysis/${gameId}`);
export const getInsights = async () => api.get('/coaching/insights');
export const getExercises = async (query?: { difficulty?: string }) => api.get('/training/exercises', { params: query });
