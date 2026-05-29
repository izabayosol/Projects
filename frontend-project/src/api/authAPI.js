import axiosInstance from './axiosConfig';

export const login = async (data) => {
  return axiosInstance.post('/auth/login', data);
};

export const logout = async () => {
  return axiosInstance.post('/auth/logout');
};

export const checkAuth = async () => {
  return axiosInstance.get('/auth/check');
};
