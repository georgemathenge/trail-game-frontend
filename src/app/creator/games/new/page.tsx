"use client"; 
import React, { useEffect, useState } from 'react';
import { GameTemplate } from '@/types/game.types'; 
import { Wand2, Clock, Users, ChevronRight } from 'lucide-react';
import { gameService } from "@/services/game.service";
import { useRouter } from 'next/navigation';
export default function TemplatePicker({ onSelect }: { onSelect: (t: GameTemplate) => void }) {
  const [templates, setTemplates] = useState<GameTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    // We call the service logic here
    const fetchData = async () => {
      try {
        setLoading(true);
        // USE YOUR SERVICE HERE
        const data = await gameService.getGameTemplates();
        setTemplates(data);
      } catch (error) {
        console.error("Error loading templates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
const router = useRouter();

    const handleSelect = (templateId: string) => {
    router.push(`/creator/games/create/${templateId}`);
  };


  // Handle Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-gray-500 font-medium">Loading templates...</p>
      </div>
    );
  }

  // Handle Error state
  if (error) {
    return (
      <div className="p-10 text-center">
        <div className="bg-red-50 text-red-700 p-4 rounded-xl inline-block border border-red-200">
          <p className="font-bold">Oops!</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

//   // Handle Empty state
//   if (!templates) {
//     return <div className="p-10 text-center text-gray-400">No templates found.</div>;
//   }


  return (
    <div className="space-y-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Choose a Game Type</h2>
        <p className="text-gray-500">Select a template to get started. You can customize everything later.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <div 
            key={template.id}
            onClick={() => handleSelect(template.id)} // When clicked, pass the template data up
            className="cursor-pointer group relative flex flex-col p-6 bg-white border-2 border-transparent rounded-2xl shadow-sm transition-all hover:border-blue-500 hover:shadow-md dark:bg-gray-800"
          >
            {/* Icon/Emoji Box */}
            <div className="text-4xl mb-4 bg-blue-50 w-16 h-16 flex items-center justify-center rounded-xl dark:bg-gray-700">
              {template.icon}
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {template.name}
            </h3>
            
            <p className="text-gray-500 dark:text-gray-400 text-sm flex-grow mb-6">
              {template.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex items-center gap-1 text-xs font-medium px-2 py-1 bg-gray-100 rounded-md dark:bg-gray-700">
                <Users size={14} /> {template.minPlayers}-{template.maxPlayers}
              </div>
              <div className="flex items-center gap-1 text-xs font-medium px-2 py-1 bg-gray-100 rounded-md dark:bg-gray-700">
                <Clock size={14} /> {template.estimatedDuration}
              </div>
              <div className={`text-xs font-medium px-2 py-1 rounded-md ${
                template.difficulty === 'easy' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {template.difficulty.toUpperCase()}
              </div>
            </div>

            <button className="flex items-center justify-center w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-xl group-hover:bg-blue-700 transition-colors">
              Use Template <ChevronRight size={18} className="ml-1" />
            </button>
          </div>
        ))}
        
        {/* "Start from Scratch" Option */}
        <div className="cursor-pointer border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-blue-500 transition-colors dark:border-gray-700">
           <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4 dark:bg-gray-800">
             <Wand2 className="text-gray-400" />
           </div>
           <h3 className="font-bold text-gray-900 dark:text-white">Empty Canvas</h3>
           <p className="text-sm text-gray-500">Create a custom game from zero</p>
        </div>
      </div>
    </div>
  );
}