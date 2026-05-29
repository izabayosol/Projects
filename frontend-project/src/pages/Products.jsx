import React, { useEffect, useState } from 'react';
import { getProducts, addProduct } from '../api/productAPI';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    productCode: '',
    productName: '',
    category: '',
    quantityInStock: '',
    unitPrice: '',
    supplierName: '',
    dateReceived: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.productCode) newErrors.productCode = 'Product code is required';
    if (!formData.productName) newErrors.productName = 'Product name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.quantityInStock) newErrors.quantityInStock = 'Quantity in stock is required';
    if (!formData.unitPrice) newErrors.unitPrice = 'Unit price is required';
    if (!formData.supplierName) newErrors.supplierName = 'Supplier name is required';
    if (!formData.dateReceived) newErrors.dateReceived = 'Date received is required';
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
      await addProduct(formData);
      setSuccessMessage('Product added successfully!');
      setFormData({
        productCode: '',
        productName: '',
        category: '',
        quantityInStock: '',
        unitPrice: '',
        supplierName: '',
        dateReceived: ''
      });
      setTimeout(() => setSuccessMessage(''), 3000);
      fetchProducts();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Error adding product');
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
    return <div className="p-6"><p>Loading products...</p></div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Products</h1>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Product</h2>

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
            <label className="block text-gray-700 font-semibold mb-2">Product Code</label>
            <input
              type="text"
              name="productCode"
              value={formData.productCode}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.productCode ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.productCode && <p className="text-red-500 text-sm mt-1">{errors.productCode}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Product Name</label>
            <input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.productName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.productName && <p className="text-red-500 text-sm mt-1">{errors.productName}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Quantity in Stock</label>
            <input
              type="number"
              name="quantityInStock"
              value={formData.quantityInStock}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.quantityInStock ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.quantityInStock && <p className="text-red-500 text-sm mt-1">{errors.quantityInStock}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Unit Price</label>
            <input
              type="number"
              name="unitPrice"
              step="0.01"
              value={formData.unitPrice}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.unitPrice ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.unitPrice && <p className="text-red-500 text-sm mt-1">{errors.unitPrice}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Supplier Name</label>
            <input
              type="text"
              name="supplierName"
              value={formData.supplierName}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.supplierName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.supplierName && <p className="text-red-500 text-sm mt-1">{errors.supplierName}</p>}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Date Received</label>
            <input
              type="date"
              name="dateReceived"
              value={formData.dateReceived}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none ${
                errors.dateReceived ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.dateReceived && <p className="text-red-500 text-sm mt-1">{errors.dateReceived}</p>}
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-teal-800 text-white px-6 py-4">
          <h2 className="text-2xl font-bold">Products List</h2>
        </div>
        {products.length === 0 ? (
          <div className="p-6 text-gray-600">No products found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-200 border-b">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Category</th>
                  <th className="px-6 py-3 text-left">Quantity</th>
                  <th className="px-6 py-3 text-left">Unit Price</th>
                  <th className="px-6 py-3 text-left">Supplier</th>
                  <th className="px-6 py-3 text-left">Date Received</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.productCode} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3">{product.productName}</td>
                    <td className="px-6 py-3">{product.category}</td>
                    <td className="px-6 py-3">{product.quantityInStock.toLocaleString()}</td>
                    <td className="px-6 py-3">${parseFloat(product.unitPrice).toLocaleString()}</td>
                    <td className="px-6 py-3">{product.supplierName}</td>
                    <td className="px-6 py-3">{new Date(product.dateReceived).toLocaleDateString()}</td>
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

export default Products;
