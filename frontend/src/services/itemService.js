import api from './api';

export const getAllItems = async () => {
  const response = await api.get('/items');
  return response.data;
};

export const getItemById = async (id) => {
  const response = await api.get(`/items/${id}`);
  return response.data;
};
