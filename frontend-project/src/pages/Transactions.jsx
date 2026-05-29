import React, { useEffect, useState } from 'react';
import { getTransactions, addTransaction, updateTransaction, deleteTransaction, getProducts, getWarehouses } from '../api/transactionAPI';
import { getProducts as fetchProducts } from '../api/productAPI';
import { getWarehouses as fetchWarehouses } from '../api/warehouseAPI';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    transactionDate: '',
    quantityMoved: '',
    transactionType: 'Stock In',
    productCode: '',
    warehouseCode: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [transRes, prodRes, wareRes] = await Promise.all([
        getTransactions(),
        fetchProducts(),
        fetchWarehouses()
      ]);
      setTransactions(transRes.data);
      setProducts(prodRes.data);
      setWarehouses(wareRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.transactionDate) newErrors.transactionDate = 'Transaction date is required';
    if (!formData.quantityMoved) newErrors.quantityMoved = 'Quantity moved is required';
    if (!formData.transactionType) newErrors.transactionType = 'Transaction type is required';
    if (!formData.productCode) newErrors.productCode = 'Product is required';
    if (!formData.warehouseCode) newErrors.warehouseCode = 'Warehouse is required';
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
      if (editingId) {
        await updateTransaction(editingId, formData);
        setSuccessMessage('Transaction updated successfully!');
      } else {
        await addTransaction(formData);
        setSuccessMessage('Transaction added successfully!');
      }
      
      setFormData({
        transactionDate: '',
        quantityMoved: '',
        transactionType: 'Stock In',
        productCode: '',
        warehouseCode: ''
      });
      setEditingId(null);
      setShowModal(false);
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchData();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Error processing transaction');
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  const handleEdit = (transaction) => {
    setFormData({
      transactionDate: transaction.transactionDate,
      quantityMoved: transaction.quantityMoved,
      transactionType: transaction.transactionType,
      productCode: transaction.productCode,
      warehouseCode: transaction.warehouseCode
    });
    setEditingId(transaction.transactionID);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      setSuccessMessage('Transaction deleted successfully!');
      setDeleteConfirm(null);
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchData();
    } catch (error) {
      setErrorMessage('Error deleting transaction');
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

  const handleAddNew = () => {
    setFormData({
      transactionDate: '',
      quantityMoved: '',
      transactionType: 'Stock In',
      productCode: '',
      warehouseCode: ''
    });
    setEditingId(null);
    setShowModal(true);
  };

  if (loading) {
    return <div className="p-6"><p>Loading transactions...</p></div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Transactions</h1>
        <button
          onClick={handleAddNew}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Add Transaction
        </button>
      </div>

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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editingId ? 'Edit Transaction' : 'Add Transaction'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Transaction Date</label>
                <input
                  type="date"
                  name="transactionDate"
                  value={formData.transactionDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.transactionDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.transactionDate && <p className="text-red-500 text-sm mt-1">{errors.transactionDate}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Transaction Type</label>
                <select
                  name="transactionType"
                  value={formData.transactionType}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.transactionType ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="Stock In">Stock In</option>
                  <option value="Stock Out">Stock Out</option>
                </select>
                {errors.transactionType && <p className="text-red-500 text-sm mt-1">{errors.transactionType}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Quantity Moved</label>
                <input
                  type="number"
                  name="quantityMoved"
                  value={formData.quantityMoved}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.quantityMoved ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.quantityMoved && <p className="text-red-500 text-sm mt-1">{errors.quantityMoved}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Product</label>
                <select
                  name="productCode"
                  value={formData.productCode}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.productCode ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a product</option>
                  {products.map(p => (
                    <option key={p.productCode} value={p.productCode}>
                      {p.productName}
                    </option>
                  ))}
                </select>
                {errors.productCode && <p className="text-red-500 text-sm mt-1">{errors.productCode}</p>}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Warehouse</label>
                <select
                  name="warehouseCode"
                  value={formData.warehouseCode}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                    errors.warehouseCode ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a warehouse</option>
                  {warehouses.map(w => (
                    <option key={w.warehouseCode} value={w.warehouseCode}>
                      {w.warehouseName}
                    </option>
                  ))}
                </select>
                {errors.warehouseCode && <p className="text-red-500 text-sm mt-1">{errors.warehouseCode}</p>}
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  {editingId ? 'Update' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingId(null);
                  }}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Delete Transaction?</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this transaction?</p>
            <div className="flex gap-4">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-blue-800 text-white px-6 py-4">
          <h2 className="text-2xl font-bold">Transactions List</h2>
        </div>
        {transactions.length === 0 ? (
          <div className="p-6 text-gray-600">No transactions found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-200 border-b">
                <tr>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Product</th>
                  <th className="px-4 py-3 text-left">Warehouse</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Quantity</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.transactionID} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{new Date(transaction.transactionDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">{transaction.productName}</td>
                    <td className="px-4 py-3">{transaction.warehouseName}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-white text-xs font-semibold ${
                        transaction.transactionType === 'Stock In' ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {transaction.transactionType}
                      </span>
                    </td>
                    <td className="px-4 py-3">{transaction.quantityMoved.toLocaleString()}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        onClick={() => handleEdit(transaction)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(transaction.transactionID)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition"
                      >
                        Delete
                      </button>
                    </td>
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

export default Transactions;
