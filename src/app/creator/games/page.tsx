"use client";
import React from "react";
import Link from "next/link";
import { Plus, Search, MoreVertical, Users, Trophy } from "lucide-react";

const games = [
  { id: 1, title: "Urban Scavenger Hunt", players: 124, status: "Live", earnings: "$1,200", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400" },
  { id: 2, title: "Midnight Mystery", players: 45, status: "Draft", earnings: "$0", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400" },
  { id: 3, title: "City Center Race", players: 890, status: "Ended", earnings: "$5,430", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400" },
];

export default function GamesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Games</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track your active game experiences.</p>
        </div>
        <Link 
          href="/creator/games/new" 
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} /> Create New Game
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-sm dark:bg-gray-800 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search games..." 
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        <select className="px-4 py-2 text-sm border border-gray-200 rounded-lg outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white">
          <option>All Status</option>
          <option>Live</option>
          <option>Draft</option>
          <option>Ended</option>
        </select>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {games.map((game) => (
          <div key={game.id} className="group overflow-hidden bg-white border border-gray-200 rounded-2xl transition-all hover:shadow-md dark:bg-gray-800 dark:border-gray-700">
            <div className="relative h-48 overflow-hidden">
              <img src={game.image} alt={game.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  game.status === 'Live' ? 'bg-green-100 text-green-700' : 
                  game.status === 'Draft' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {game.status}
                </span>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 dark:text-white">{game.title}</h3>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <MoreVertical size={18} />
                </button>
              </div>
              
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Users size={16} className="text-blue-500" /> {game.players} players
                </div>
                <div className="flex items-center gap-1">
                  <Trophy size={16} className="text-yellow-500" /> {game.earnings}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <Link href={`/creator/games/${game.id}`} className="flex items-center justify-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                  Edit Game
                </Link>
                <Link href={`/creator/games/${game.id}/participants`} className="flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  View Stats
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}