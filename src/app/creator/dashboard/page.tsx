"use client";
import React from "react";
// 1. Import your template chart component
// Note: Adjust the import path based on where you saved the file you gave me
import MonthlySalesChart from "@/components/ecommerce/MonthlySalesChart";
import { 
  Users, 
  Gamepad2, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Trophy,
  ArrowUpRight
} from "lucide-react";

const stats = [
  { name: "Total Earnings", value: "$12,450", icon: DollarSign, color: "text-brand-500", bg: "bg-brand-50" },
  { name: "Active Players", value: "1,284", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
  { name: "My Games", value: "8", icon: Gamepad2, color: "text-purple-500", bg: "bg-purple-50" },
  { name: "Avg. Rating", value: "4.9", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-50" },
];

const recentActivity = [
  { id: 1, user: "Sarah M.", action: "joined 'Urban Scavenger'", time: "2 mins ago", avatar: "S" },
  { id: 2, user: "John D.", action: "completed 'City Race'", time: "15 mins ago", avatar: "J" },
  { id: 3, user: "Mike R.", action: "purchased 'Midnight Mystery'", time: "1 hour ago", avatar: "M" },
];

export default function CreatorDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
          Creator Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Monitor your game performance and monthly revenue.
        </p>
      </div>

      {/* Stats Cards - Matching the template card style */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} dark:bg-white/5`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="flex items-center text-xs font-medium text-green-500">
                <TrendingUp size={14} className="mr-1" /> +12%
              </span>
            </div>
            <div className="mt-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">{stat.name}</span>
              <h4 className="mt-1 text-2xl font-bold text-gray-800 dark:text-white/90">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Side: Your Template Monthly Sales Chart */}
        <div className="lg:col-span-2">
          <MonthlySalesChart />
        </div>

        {/* Right Side: Recent Activity (Matching your chart's card style) */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Recent Activity
            </h3>
            <button className="text-sm font-medium text-brand-500 hover:text-brand-600">
              View All
            </button>
          </div>
          
          <div className="space-y-6">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 font-bold text-sm">
                  {item.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90 truncate">
                    {item.user} <span className="font-normal text-gray-500">{item.action}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-brand-500 p-6 text-white shadow-lg shadow-brand-500/20">
          <h3 className="text-xl font-bold">Launch a new game</h3>
          <p className="mt-2 text-white/80 text-sm">
            Ready to grow your audience? Create a new experience and start earning.
          </p>
          <button className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-brand-500 hover:bg-gray-50 transition-colors">
            <Gamepad2 size={18} /> Create New Game
          </button>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 dark:text-white/90">Upcoming Payouts</h3>
            <Calendar size={18} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">December Earnings</span>
              </div>
              <span className="text-sm font-bold text-gray-800 dark:text-white">$4,250.00</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4 dark:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">November Earnings</span>
              </div>
              <span className="text-sm font-bold text-gray-800 dark:text-white text-opacity-50 underline cursor-pointer">View Invoice</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}