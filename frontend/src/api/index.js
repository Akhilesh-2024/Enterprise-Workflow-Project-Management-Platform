import axios from 'axios';
import { demoAPI } from './demo';

const API_BASE = process.env.REACT_APP_API_URL || '';
const DEMO_MODE_KEY = 'workflowDemoMode';

export const isDemoMode = () => localStorage.getItem(DEMO_MODE_KEY) === 'true';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  me: () => isDemoMode() ? Promise.resolve({ data: JSON.parse(localStorage.getItem('user') || 'null') }) : api.get('/auth/me'),
  getUsers: () => isDemoMode() ? demoAPI.getUsers() : api.get('/auth/users'),
};

export const projectAPI = {
  getAll: () => isDemoMode() ? demoAPI.getProjects() : api.get('/projects'),
  getById: (id) => isDemoMode() ? demoAPI.getProject(id) : api.get(`/projects/${id}`),
  create: (data) => isDemoMode() ? demoAPI.createProject(data) : api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => isDemoMode() ? demoAPI.deleteProject(id) : api.delete(`/projects/${id}`),
  addMember: (projectId, userId) => isDemoMode() ? demoAPI.addMember(projectId, userId) : api.post(`/projects/${projectId}/members/${userId}`),
  removeMember: (projectId, userId) => isDemoMode() ? demoAPI.removeMember(projectId, userId) : api.delete(`/projects/${projectId}/members/${userId}`),
};

export const taskAPI = {
  getByProject: (projectId) => isDemoMode() ? demoAPI.getProjectTasks(projectId) : api.get(`/projects/${projectId}/tasks`),
  getById: (taskId) => api.get(`/tasks/${taskId}`),
  create: (projectId, data) => isDemoMode() ? demoAPI.createTask(projectId, data) : api.post(`/projects/${projectId}/tasks`, data),
  update: (taskId, data) => api.put(`/tasks/${taskId}`, data),
  updateStatus: (taskId, status) => isDemoMode() ? demoAPI.updateTaskStatus(taskId, status) : api.patch(`/tasks/${taskId}/status`, { status }),
  delete: (taskId) => isDemoMode() ? demoAPI.deleteTask(taskId) : api.delete(`/tasks/${taskId}`),
  myTasks: () => isDemoMode() ? demoAPI.getMyTasks() : api.get('/tasks/my'),
  assignedTasks: () => isDemoMode() ? demoAPI.getAssignedTasks() : api.get('/tasks/assigned'),
};

export const dashboardAPI = {
  get: () => isDemoMode() ? demoAPI.getDashboard() : api.get('/dashboard'),
};

export default api;
