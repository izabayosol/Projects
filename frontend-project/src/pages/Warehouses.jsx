import React, { useEffect, useState } from 'react';
import { getWarehouses, addWarehouse } from '../api/warehouseAPI';

const Warehouses = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    warehouseCode: '',
    warehouseName: '',
    warehouseLocation: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const fetchWarehouses = async () => {
    try {
      const response = await getWarehouses();
      setWarehouses(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching warehouses:', error);
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.warehouseCode) newErrors.warehouseCode = 'Warehouse code is required';
    if (!formData.warehouseName) newErrors.warehouseName = 'Warehouse name is required';
    if (!formData.warehouseLocation) newErrors.warehouseLocation = 'Warehouse location is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    try {
      await addWarehouse(formData);
      setSuccessMessage('Warehouse added successfully!');
      setFormData({
        warehouseCode: '',
        warehouseName: '',
        warehouseLocation: ''
      });
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchWarehouses();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Error adding warehouse');
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  if (loading) {
    return <div className="p-6"><p>Loading warehouses...</p></div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Warehouses</h1>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Warehouse</h2>

        {successMessage && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Warehouse Code</label>
            <input
              type="text"
              name="warehouseCode"
              value={formData.warehouseCode}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.warehouseCode ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.warehouseCode && <p className="text-red-500 text-sm mt-1">{errors.warehouseCode}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Warehouse Name</label>
            <input
              type="text"
              name="warehouseName"
              value={formData.warehouseName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.warehouseName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.warehouseName && <p className="text-red-500 text-sm mt-1">{errors.warehouseName}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-2">Warehouse Location</label>
            <input
              type="text"
              name="warehouseLocation"
              value={formData.warehouseLocation}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.warehouseLocation ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.warehouseLocation && <p className="text-red-500 text-sm mt-1">{errors.warehouseLocation}</p>}
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Add Warehouse
            </button>
          </div>
        </form>
      </div>

      {/* Warehouses Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-green-800 text-white px-6 py-4">
          <h2 className="text-2xl font-bold">Warehouses List</h2>
        </div>
        {warehouses.length === 0 ? (
          <div className="p-6 text-gray-600">No warehouses found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-200 border-b">
                <tr>
                  <th className="px-6 py-3 text-left">Code</th>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Location</th>
                </tr>
              </thead>
              <tbody>
                {warehouses.map((warehouse) => (
                  <tr key={warehouse.warehouseCode} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3">{warehouse.warehouseCode}</td>
                    <td className="px-6 py-3">{warehouse.warehouseName}</td>
                    <td className="px-6 py-3">{warehouse.warehouseLocation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Warehouses;
