import axiosInstance from './axiosConfig';

export const getWarehouses = async () => {
  return axiosInstance.get('/warehouses');
};

export const addWarehouse = async (data) => {
  return axiosInstance.post('/warehouses', data);
};
