import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const Analytics = ({ salesData }) => {
  const salesChartData = {
    labels: salesData ? salesData.map(record => record.month) : [],
    datasets: [
      {
        label: 'Sales Revenue',
        data: salesData ? salesData.map(record => record.revenue) : [],
        fill: true,
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: 'rgb(59, 130, 246)',
        tension: 0.4,
      },
    ],
  };

  const salesOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'white',
        },
      },
      title: {
        display: true,
        text: 'Monthly Sales Performance',
        color: 'white',
        font: {
          size: 16,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: 'white',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        ticks: {
          color: 'white',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  const revenueData = {
    labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
    datasets: [{
      label: 'Quarterly Revenue',
      data: [250000, 280000, 310000, 350000],
      backgroundColor: 'rgba(234, 179, 8, 0.6)',
      borderColor: 'rgb(234, 179, 8)',
      borderWidth: 1,
    }],
  };
  
  const revenueOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: 'white' },
      },
      title: {
        display: true,
        text: 'Quarterly Revenue Trends',
        color: 'white',
        font: { size: 16 },
      },
    },
    scales: {
      x: {
      ticks: { color: 'white' },
      grid: { color: 'rgba(255, 255, 255, 0.1)' },
    },
    y: {
      ticks: { color: 'white' },
      grid: { color: 'rgba(255, 255, 255, 0.1)' },
    },
  },
};

  const acquisitionData = {
    labels: ['Website', 'Referral', 'Social Media', 'Partnership'],
    datasets: [{
      label: 'Customer Source',
      data: [300, 500, 250, 450],
      backgroundColor: [
        'rgba(59, 130, 246, 0.6)',
        'rgba(14, 165, 233, 0.6)',
        'rgba(34, 197, 94, 0.6)',
        'rgba(249, 115, 22, 0.6)',
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(14, 165, 233)',
        'rgb(34, 197, 94)',
        'rgb(249, 115, 22)',
      ],
      borderWidth: 1,
    }],
  };

  const acquisitionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: 'white' },
      },
      title: {
        display: true,
        text: 'Customer Acquisition Sources',
        color: 'white',
        font: { size: 16 },
      },
    },
  };

  return (
    <div className="p-6 themed-text-primary text-left">
      <h1 className="text-3xl font-bold mb-6 font-display">Analytics & Market Data</h1>
      <p className="text-lg mb-8 text-gray-400">
        Gain valuable insights into your business performance and the market trends that matter to you.
      </p>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Business Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-lg shadow-xl themed-border border border-gray-700 h-64 flex items-center justify-center">
            <Line options={salesOptions} data={salesChartData} />
          </div>
          <div className="bg-slate-800 p-6 rounded-lg shadow-xl themed-border border border-gray-700 h-64 flex items-center justify-center">
            <Bar options={revenueOptions} data={revenueData} />
          </div>
          <div className="bg-slate-800 p-6 rounded-lg shadow-xl themed-border border border-gray-700 h-64 flex items-center justify-center">
            <Doughnut options={acquisitionOptions} data={acquisitionData} />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Market Data</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 p-4 rounded-lg shadow-xl themed-border border border-gray-700">
            <h3 className="text-xl font-semibold mb-2 text-white">Market Trends</h3>
            <div className="overflow-x-auto">
              <div className="min-w-full table-auto">
                <div className="flex bg-gray-700 text-gray-400 font-bold p-2 rounded-t-lg">
                  <div className="flex-1">Metric</div>
                  <div className="flex-1">Value</div>
                  <div className="flex-1">Change</div>
                </div>
                <div className="flex items-center p-2 border-b border-gray-600">
                  <div className="flex-1">S&P 500</div>
                  <div className="flex-1">5,200</div>
                  <div className="flex-1 text-green-400">+1.2%</div>
                </div>
                <div className="flex items-center p-2 border-b border-gray-600">
                  <div className="flex-1">NASDAQ</div>
                  <div className="flex-1">17,800</div>
                  <div className="flex-1 text-green-400">+0.8%</div>
                </div>
                <div className="flex items-center p-2 border-b border-gray-600">
                  <div className="flex-1">BTC</div>
                  <div className="flex-1">$65,000</div>
                  <div className="flex-1 text-red-400">-2.5%</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg shadow-xl themed-border border border-gray-700">
            <h3 className="text-xl font-semibold mb-2 text-white">Industry News Feed</h3>
            <ul className="space-y-2">
              <li className="text-sm p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors duration-200">
                <a href="#" className="text-gray-300">Tech giants announce new partnership for AI research.</a>
              </li>
              <li className="text-sm p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors duration-200">
                <a href="#" className="text-gray-300">Global supply chain report indicates increased stability.</a>
              </li>
              <li className="text-sm p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors duration-200">
                <a href="#" className="text-gray-300">New regulations expected to impact the finance sector.</a>
              </li>
              <li className="text-sm p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors duration-200">
                <a href="#" className="text-gray-300">Startup raises Series C funding to expand into European market.</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;