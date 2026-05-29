import axiosInstance from './axiosConfig';

export const getProducts = async () => {
  return axiosInstance.get('/products');
};

export const addProduct = async (data) => {
  return axiosInstance.post('/products', data);
};
