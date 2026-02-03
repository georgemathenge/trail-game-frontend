"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Wallet
} from "lucide-react";

// Dynamically import ApexCharts
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function EarningsPage() {
  // Chart Config for Revenue Trend
  const chartOptions: ApexOptions = {
    colors: ["#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [50, 100],
      },
    },
    xaxis: {
      categories: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { labels: { show: true } },
    grid: { borderColor: "#f1f1f1" },
  };

  const chartSeries = [
    { name: "Revenue", data: [2100, 4800, 3800, 5200, 6100, 7500] }
  ];

  const transactions = [
    { id: "TX-9012", date: "Feb 24, 2024", amount: "$1,200.00", method: "PayPal", status: "Completed" },
    { id: "TX-8943", date: "Feb 18, 2024", amount: "$850.50", method: "Bank Transfer", status: "Processing" },
    { id: "TX-8821", date: "Feb 10, 2024", amount: "$2,100.00", method: "PayPal", status: "Completed" },
    { id: "TX-8700", date: "Feb 02, 2024", amount: "$450.00", method: "PayPal", status: "Failed" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">Earnings & Payouts</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track your revenue and manage your withdrawal history.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 dark:bg-white/5 dark:border-gray-800 dark:text-gray-300">
            <Download size={18} /> Export Report
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
            Request Payout
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="p-6 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 rounded-xl dark:bg-blue-500/10">
              <Wallet className="w-6 h-6 text-blue-600" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded-full dark:bg-green-500/10">
              <TrendingUp size={12} className="mr-1" /> +18%
            </span>
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">Total Balance</p>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white/90">$8,450.00</h2>
        </div>

        <div className="p-6 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
          <div className="p-3 w-fit bg-green-50 rounded-xl dark:bg-green-500/10">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">Paid Out</p>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white/90">$12,200.00</h2>
        </div>

        <div className="p-6 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
          <div className="p-3 w-fit bg-yellow-50 rounded-xl dark:bg-yellow-500/10">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">Pending Payout</p>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white/90">$1,450.50</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Earnings Chart */}
        <div className="lg:col-span-2 p-6 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
          <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white/90">Revenue Trend</h3>
          <div className="h-[300px] w-full">
            <ReactApexChart 
              options={chartOptions} 
              series={chartSeries} 
              type="area" 
              height="100%" 
            />
          </div>
        </div>

        {/* Payment Methods */}
        <div className="p-6 bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
          <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white/90">Payout Method</h3>
          <div className="p-4 border border-blue-100 bg-blue-50/50 rounded-2xl dark:border-blue-500/20 dark:bg-blue-500/5">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white rounded-lg shadow-sm dark:bg-gray-800">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="w-6 h-6" alt="Paypal" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-800 dark:text-white">alex.j@example.com</p>
                <p className="text-xs text-gray-500">Linked Primary</p>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors dark:bg-transparent dark:border-gray-700 dark:text-blue-400">
            Manage Payout Methods
          </button>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="overflow-hidden bg-white border border-gray-200 rounded-2xl dark:bg-white/[0.03] dark:border-gray-800">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Transaction History</h3>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-white/[0.02]">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Transaction ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-white/90">{tx.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{tx.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-800 dark:text-white/90">{tx.amount}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      tx.status === 'Completed' ? 'bg-green-50 text-green-600 dark:bg-green-500/10' :
                      tx.status === 'Processing' ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10' :
                      'bg-red-50 text-red-600 dark:bg-red-500/10'
                    }`}>
                      {tx.status === 'Completed' && <CheckCircle2 size={12} />}
                      {tx.status === 'Processing' && <Clock size={12} />}
                      {tx.status === 'Failed' && <AlertCircle size={12} />}
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 text-right">{tx.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}