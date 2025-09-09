import React, { useState } from 'react';

const DataInputForm = ({ onDataSubmit }) => {
  const [month, setMonth] = useState('');
  const [revenue, setRevenue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (month && revenue) {
      onDataSubmit({ month, revenue: parseInt(revenue, 10) });
      setMonth('');
      setRevenue('');
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-xl themed-border border border-gray-700 mb-6">
      <h2 className="text-xl font-semibold mb-3 text-cyan-400">Add Sales Data</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="month" className="block text-sm font-medium text-gray-400">Month</label>
          <input
            type="text"
            id="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="mt-1 block w-full bg-slate-700 border-gray-600 rounded-md shadow-sm p-2 text-white placeholder-gray-500 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
            placeholder="e.g., August"
            required
          />
        </div>
        <div>
          <label htmlFor="revenue" className="block text-sm font-medium text-gray-400">Revenue (USD)</label>
          <input
            type="number"
            id="revenue"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            className="mt-1 block w-full bg-slate-700 border-gray-600 rounded-md shadow-sm p-2 text-white placeholder-gray-500 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"
            placeholder="e.g., 90000"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
        >
          Submit Data
        </button>
      </form>
    </div>
  );
};

export default DataInputForm;