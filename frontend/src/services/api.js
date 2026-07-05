import axios from 'axios';

const API_BASE_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3450/api'
    : 'https://notes-management-system-2-vzab.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginAPI = async (data) => {
  const res = await api.post('/auth/login', data);
  localStorage.setItem('token', res.data.accesstoken);
  return res.data;
};

export const registerAPI = async (data) => {
  const res = await api.post('/auth/register', data);
  return res.data;
};

export const getProjectsAPI = async (token) => {
  const res = await api.get('/projects/projects', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const createProjectAPI = async (data, token) => {
  const res = await api.post('/projects/create', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const explainCodeAPI = async (data, token) => {
  const res = await api.post('/ai/explain', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getProjectSnippetsAPI = async (projectId, token, params = {}) => {
  const res = await api.get(`/ai/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params,
  });
  return res.data;
};

export const deleteProjectAPI = async (projectId, token) => {
  const res = await api.delete(`/projects/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const deleteSnippetAPI = async (snippetId, token) => {
  const res = await api.delete(`/ai/snippet/${snippetId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export default api;