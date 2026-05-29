import axiosInstance from './axiosConfig';

export const getTransactions = async () => {
  return axiosInstance.get('/transactions');
};

export const addTransaction = async (data) => {
  return axiosInstance.post('/transactions', data);
};

export const updateTransaction = async (id, data) => {
  return axiosInstance.put(`/transactions/${id}`, data);
};

export const deleteTransaction = async (id) => {
  return axiosInstance.delete(`/transactions/${id}`);
};

export const getReports = async (params) => {
  return axiosInstance.get('/transactions/reports', { params });
};
