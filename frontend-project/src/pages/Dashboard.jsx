import React, { useEffect, useState } from 'react';
import { getProducts } from '../api/productAPI';
import { getWarehouses } from '../api/warehouseAPI';
import { getTransactions } from '../api/transactionAPI';

const Dashboard = () => {
  const [totals, setTotals] = useState({
    products: 0,
    warehouses: 0,
    transactions: 0
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, warehousesRes, transactionsRes] = await Promise.all([
          getProducts(),
          getWarehouses(),
          getTransactions()
        ]);

        setTotals({
          products: productsRes.data.length,
          warehouses: warehousesRes.data.length,
          transactions: transactionsRes.data.length
        });

        setRecentTransactions(transactionsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Products Card */}
        <div className="bg-teal-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Total Products</h3>
          <p className="text-4xl font-bold">{totals.products}</p>
        </div>

        {/* Total Warehouses Card */}
        <div className="bg-green-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Total Warehouses</h3>
          <p className="text-4xl font-bold">{totals.warehouses}</p>
        </div>

        {/* Total Transactions Card */}
        <div className="bg-blue-600 text-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Total Transactions</h3>
          <p className="text-4xl font-bold">{totals.transactions}</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
        {recentTransactions.length === 0 ? (
          <p className="text-gray-600">No transactions yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-200 border-b">
                <tr>
                  <th className="px-4 py-2 text-left">Date</th>
                  <th className="px-4 py-2 text-left">Product</th>
                  <th className="px-4 py-2 text-left">Warehouse</th>
                  <th className="px-4 py-2 text-left">Type</th>
                  <th className="px-4 py-2 text-left">Quantity</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((t) => (
                  <tr key={t.transactionID} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{new Date(t.transactionDate).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{t.productName}</td>
                    <td className="px-4 py-2">{t.warehouseName}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-white text-xs font-semibold ${
                        t.transactionType === 'Stock In' ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {t.transactionType}
                      </span>
                    </td>
                    <td className="px-4 py-2">{t.quantityMoved}</td>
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

export default Dashboard;
