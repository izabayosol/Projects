import React, { useState } from 'react';
import { getReports } from '../api/transactionAPI';

const Reports = () => {
  const [reportType, setReportType] = useState('daily');
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0, 10));
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [summaryData, setSummaryData] = useState({
    totalIn: 0,
    totalOut: 0,
    netMovement: 0
  });

  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await getReports({ type: reportType, date: reportDate });
      setReportData(response.data);

      let totalIn = 0;
      let totalOut = 0;
      response.data.forEach((t) => {
        if (t.transactionType === 'Stock In') {
          totalIn += t.quantityMoved;
        } else {
          totalOut += t.quantityMoved;
        }
      });

      setSummaryData({
        totalIn,
        totalOut,
        netMovement: totalIn - totalOut
      });
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = (e) => {
    e.preventDefault();
    fetchReport();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen print:bg-white">
      <div className="flex flex-col gap-6 mb-8 print:hidden">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 bg-white rounded-lg shadow-lg p-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
            <p className="text-gray-600 mt-2">Select report options and click Generate to load results.</p>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            disabled={reportData.length === 0}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition disabled:opacity-50"
          >
            Print
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 print:hidden">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Generate Report</h2>
          <form onSubmit={handleGenerateReport} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Date</label>
              <input
                type="date"
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate'}
              </button>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={handlePrint}
                disabled={reportData.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
              >
                Print
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Summary Cards */}
      {reportData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 print:hidden">
          <div className="bg-green-600 text-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Total Stock In</h3>
            <p className="text-4xl font-bold">{summaryData.totalIn.toLocaleString()}</p>
          </div>

          <div className="bg-red-600 text-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Total Stock Out</h3>
            <p className="text-4xl font-bold">{summaryData.totalOut.toLocaleString()}</p>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Net Movement</h3>
            <p className="text-4xl font-bold">{summaryData.netMovement.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Report Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-teal-800 text-white px-6 py-4 print:bg-gray-800">
          <h2 className="text-2xl font-bold">Report Results</h2>
        </div>
        {reportData.length === 0 ? (
          <div className="p-6 text-gray-600">Generate a report to see results</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-200 border-b">
                <tr>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Product</th>
                  <th className="px-6 py-3 text-left">Warehouse</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Quantity</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((transaction) => (
                  <tr key={transaction.transactionID} className="border-b hover:bg-gray-50 print:border-gray-300">
                    <td className="px-6 py-3">{new Date(transaction.transactionDate).toLocaleDateString()}</td>
                    <td className="px-6 py-3">{transaction.productName}</td>
                    <td className="px-6 py-3">{transaction.warehouseName}</td>
                    <td className="px-6 py-3">
                      <span className={`px-2 py-1 rounded text-white text-xs font-semibold ${
                        transaction.transactionType === 'Stock In' ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {transaction.transactionType}
                      </span>
                    </td>
                    <td className="px-6 py-3">{transaction.quantityMoved.toLocaleString()}</td>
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

export default Reports;
