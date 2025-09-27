import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'production'
  ? 'https://apartment-editor-backend.onrender.com/api'
  : 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  console.log('Auth token:', token ? `Present (${token.slice(0, 10)}...)` : 'Missing');
  if (!token) {
    throw new Error('No token found. Please log in.');
  }
  return {
    headers: { Authorization: `Bearer ${token}` },
  };
};

const normalizeVector = (vec) => ({
  x: Number.isFinite(vec?.x) ? vec.x : 0,
  y: Number.isFinite(vec?.y) ? vec.y : 0,
  z: Number.isFinite(vec?.z) ? vec.z : 0,
});

export const register = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/register`, { email, password });
  return response.data;
};

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password });
  console.log('Login response:', response.data);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

export const createProject = async (name, data, layout_id) => {
  const response = await axios.post(`${API_URL}/projects`, { name, data, layout_id }, getAuthHeader());
  return response.data;
};

export const getProjects = async () => {
  const response = await axios.get(`${API_URL}/projects`, getAuthHeader());
  return response.data;
};

export const getProject = async (id) => {
  console.log('api: Fetching project:', id);
  const response = await axios.get(`${API_URL}/projects/${id}`, getAuthHeader());
  console.log('api: Fetched project:', response.data);
  return response.data;
};

export const updateProject = async (id, name, data) => {
  const response = await axios.put(
    `${API_URL}/projects/${id}`,
    { name, data },
    getAuthHeader()
  );
  return response.data;
};

export const deleteProject = async (id) => {
  console.log('api: Deleting project:', id);
  const response = await axios.delete(`${API_URL}/projects/${id}`, getAuthHeader());
  console.log('api: Delete project response:', response.data);
  return response.data;
};

export const createObject = async (projectId, furnitureId, position, rotation, materialId, scale) => {
  const normalizedPosition = normalizeVector(position);
  const normalizedRotation = normalizeVector(rotation);
  console.log('api: Creating object:', { projectId, furnitureId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale });
  const response = await axios.post(
    `${API_URL}/project-objects`,
    { projectId, furnitureId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale },
    getAuthHeader()
  );
  console.log('api: Created object:', JSON.stringify(response.data, null, 2));
  return response.data;
};

export const getObjects = async (projectId) => {
  console.log('api: Fetching objects for project:', projectId);
  const response = await axios.get(`${API_URL}/project-objects/project/${projectId}`, getAuthHeader());
  console.log('api: Fetched objects:', JSON.stringify(response.data, null, 2));
  return response.data;
};

export const updateObject = async (id, projectId, position, rotation, materialId, scale) => {
  const normalizedPosition = normalizeVector(position);
  const normalizedRotation = normalizeVector(rotation);
  console.log('api: Updating object:', { id, projectId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale });
  const response = await axios.put(
    `${API_URL}/project-objects/${id}`,
    { projectId, position: normalizedPosition, rotation: normalizedRotation, materialId, scale },
    getAuthHeader()
  );
  console.log('api: Updated object:', JSON.stringify(response.data, null, 2));
  return response.data;
};

export const deleteObject = async (id, projectId) => {
  const response = await axios.delete(
    `${API_URL}/project-objects/${id}`,
    { data: { projectId }, ...getAuthHeader() }
  );
  return response.data;
};

export const getDefaultFurniture = async () => {
  try {
    const response = await axios.get(`${API_URL}/furniture/default`, getAuthHeader());
    return response.data;
  } catch (error) {
    console.error('Get default furniture error:', error.response?.data?.message || error.message);
    throw error;
  }
};

export const getUserFurniture = async () => {
  try {
    const response = await axios.get(`${API_URL}/furniture/user`, getAuthHeader());
    return response.data;
  } catch (error) {
    console.error('Get user furniture error:', error.response?.data?.message || error.message);
    throw error;
  }
};

export const uploadFurniture = async (file, name, defaultMaterialId) => {
  try {
    const token = localStorage.getItem('token');
    console.log('Upload furniture token:', token ? `Present (${token.slice(0, 10)}...)` : 'Missing');
    if (!token) {
      throw new Error('No token found. Please log in.');
    }
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', name);
    if (defaultMaterialId !== null && defaultMaterialId !== undefined && !isNaN(defaultMaterialId)) {
      formData.append('defaultMaterialId', defaultMaterialId);
    }
    const response = await axios.post(`${API_URL}/furniture/upload`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log('Upload furniture response:', response.data);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    console.error('Upload furniture error:', errorMessage);
    throw new Error(errorMessage);
  }
};

export const deleteFurniture = async (id) => {
  try {
    console.log('api: Deleting furniture:', { id });
    const response = await axios.delete(`${API_URL}/furniture/${id}`, getAuthHeader());
    console.log('api: Delete furniture response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Delete furniture error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

export const getLayouts = async () => {
  try {
    const response = await axios.get(`${API_URL}/layouts`);
    return response.data;
  } catch (error) {
    console.error('Get layouts error:', error.response?.data?.message || error.message);
    throw error;
  }
};