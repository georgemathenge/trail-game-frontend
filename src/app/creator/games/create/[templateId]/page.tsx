"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { gameService } from '@/services/game.service';
import { GameTemplate } from '@/types/game.types';
import { 
  Save, ArrowLeft, Settings, Users, Clock, MapPin, 
  Camera, ListOrdered, Tag, Target, Brain, Trophy,
  Plus, Trash2, ChevronRight, Map as MapIcon
} from 'lucide-react';
import dynamic from 'next/dynamic'; // <--- THIS IS THE MISSING LINE

import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl'; // 1. Import the base library
const Map = dynamic(() => import('react-map-gl/mapbox').then(mod => mod.Map), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-gray-100 animate-pulse rounded-3xl" />
});

import { Marker, NavigationControl } from 'react-map-gl/mapbox';
export default function GameEditor() {
  const { templateId } = useParams();
  const router = useRouter();
  
  // --- STATE ---
  const [step, setStep] = useState(1); // 1: Settings, 2: Checkpoints
  const [gameData, setGameData] = useState<GameTemplate | null>(null);
  const [selectedCheckpointId, setSelectedCheckpointId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await gameService.getGameTemplates();
      const template = data.find(t => t.id === templateId);
      
      // Initialize checkpoints array if it doesn't exist in template
      if (template && !template.checkpoints) {
        template.checkpoints = [];
      }
      setGameData(template || null);
    };
    load();
  }, [templateId]);

  // --- HELPERS ---
  const updateField = (field: keyof GameTemplate, value: any) => {
    if (!gameData) return;
    setGameData({ ...gameData, [field]: value });
  };

  const updateSetting = (key: string, value: any) => {
    if (!gameData) return;
    setGameData({
      ...gameData,
      settings: { ...gameData.settings, [key]: value }
    });
  };

  const toggleArrayItem = (field: 'bestFor' | 'checkpointTypes', item: string) => {
    if (!gameData) return;
    const currentItems = gameData[field] || [];
    const newItems = currentItems.includes(item)
      ? currentItems.filter(i => i !== item)
      : [...currentItems, item];
    updateField(field, newItems);
  };

  // --- CHECKPOINT LOGIC ---
  const addCheckpoint = () => {
    if (!gameData) return;
    const newId = Math.random().toString(36).substr(2, 9);
    const newCheckpoint = {
      id: newId,
      title: `Checkpoint ${gameData.checkpoints?.length + 1 || 1}`,
      clue: '',
      task: '',
      points: 10,
      location: { lat: -1.286389, lng: 36.817223 }, // Default coords
      verificationType: 'photo'
    };
    const updatedCheckpoints = [...(gameData.checkpoints || []), newCheckpoint];
    updateField('checkpoints', updatedCheckpoints);
    setSelectedCheckpointId(newId);
  };

  const handleMapClick = (lat: number, lng: number) => {
  if (!gameData) return;
  
  const newId = Math.random().toString(36).substr(2, 9);
  const newCheckpoint = {
    id: newId,
    title: `Checkpoint ${gameData.checkpoints?.length + 1 || 1}`,
    clue: '',
    task: '',
    points: 10,
    location: { lat, lng }, // Coords from Mapbox
    verificationType: 'photo'
  };
  
  const updatedCheckpoints = [...(gameData.checkpoints || []), newCheckpoint];
  setGameData({ ...gameData, checkpoints: updatedCheckpoints });
  setSelectedCheckpointId(newId);
};

  const updateCheckpoint = (id: string, field: string, value: any) => {
    if (!gameData) return;
    const updated = gameData.checkpoints.map(cp => 
      cp.id === id ? { ...cp, [field]: value } : cp
    );
    updateField('checkpoints', updated);
  };

  const deleteCheckpoint = (id: string) => {
    if (!gameData) return;
    const updated = gameData.checkpoints.filter(cp => cp.id !== id);
    updateField('checkpoints', updated);
    if (selectedCheckpointId === id) setSelectedCheckpointId(null);
  };

  const handlePublish = async () => {
    setIsSaving(true);
    console.log("FINAL GAME OBJECT:", gameData);
    // await gameService.saveGame(gameData);
    setTimeout(() => {
      setIsSaving(false);
      router.push('/creator/games');
    }, 1500);
  };

  if (!gameData) return (
    <div className="flex h-screen items-center justify-center">
      <div className="animate-pulse text-gray-400">Loading Editor...</div>
    </div>
  );

  const activeCheckpoint = gameData.checkpoints?.find(cp => cp.id === selectedCheckpointId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-20">
      {/* --- STICKY HEADER --- */}
      <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur-md dark:bg-gray-900/80 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => step === 2 ? setStep(1) : router.back()} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                {step === 1 ? <Settings size={18}/> : <MapIcon size={18}/>}
                {step === 1 ? "Step 1: Game Settings" : "Step 2: Place Checkpoints"}
              </h1>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{gameData.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
          {step === 1 && (
    <button onClick={() => setStep(2)} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">
      Next: Add Checkpoints
    </button>
  )}
  {step === 2 && (
    <button onClick={() => setStep(3)} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">
      Next: Preview Game
    </button>
  )}
  {step === 3 && (
    <button onClick={handlePublish} className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold">
      Confirm & Publish
    </button>
  )}
          </div>
        </div>
      </header>

      {/* --- PHASE 1: GENERAL SETTINGS --- */}
      {step === 1 && (
        <main className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2"><Tag size={20} className="text-blue-500" /> Identity</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium mb-2">Icon</label>
                  <input type="text" value={gameData.icon} onChange={(e) => updateField('icon', e.target.value)} className="w-full text-3xl p-3 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-xl text-center" />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-sm font-medium mb-2">Game Name</label>
                  <input type="text" value={gameData.name} onChange={(e) => updateField('name', e.target.value)} className="w-full p-3 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-xl" />
                </div>
                <div className="md:col-span-4">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea value={gameData.description} onChange={(e) => updateField('description', e.target.value)} className="w-full p-3 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-xl h-24" />
                </div>
              </div>
            </section>

            <section className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2"><ListOrdered size={20} className="text-purple-500" /> Gameplay Rules</h2>
              <div className="space-y-2">
                <ToggleRow label="Sequential Progress" desc="Players must visit checkpoints in order" checked={gameData.settings.isSequential} onChange={(val) => updateSetting('isSequential', val)} />
                <ToggleRow label="Allow Skipping" desc="Let players skip hard checkpoints" checked={gameData.settings.allowSkipping} onChange={(val) => updateSetting('allowSkipping', val)} />
                <ToggleRow label="Require Photo Proof" desc="Users must upload a photo to proceed" checked={gameData.settings.requirePhotoProof} onChange={(val) => updateSetting('requirePhotoProof', val)} icon={<Camera size={18} />} />
                <ToggleRow label="GPS Verification" desc="Users must be at the physical location" checked={gameData.settings.requireGpsProof} onChange={(val) => updateSetting('requireGpsProof', val)} icon={<MapPin size={18} />} />
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <section className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-md font-bold mb-4 flex items-center gap-2"><Brain size={18} className="text-orange-500" /> Experience</h2>
              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Difficulty</label>
                <select value={gameData.difficulty} onChange={(e) => updateField('difficulty', e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-lg"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Duration</label>
                <input type="text" value={gameData.estimatedDuration} onChange={(e) => updateField('estimatedDuration', e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-lg" />
              </div>
            </section>
            
            <section className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-md font-bold mb-4 flex items-center gap-2"><Trophy size={18} className="text-yellow-500" /> Scoring</h2>
              <select value={gameData.settings.scoringMethod} onChange={(e) => updateSetting('scoringMethod', e.target.value)} className="w-full p-2.5 bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-lg">
                <option value="points">Points Based</option>
                <option value="time_based">Time Based</option>
              </select>
            </section>
          </div>
        </main>
      )}

      {/* --- PHASE 2: CHECKPOINT EDITOR --- */}
      {step === 2 && (
        <main className="max-w-7xl mx-auto px-6 py-6 h-[calc(100vh-120px)] grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in slide-in-from-right-10 duration-500">
          
          {/* MAP PLACEHOLDER (COL 1-8) */}
        {/* --- PHASE 2: MAP EDITOR (COL 1-8) --- */}
<div className="lg:col-span-8 bg-gray-200 dark:bg-gray-800 rounded-3xl border-4 border-white dark:border-gray-900 shadow-inner relative overflow-hidden h-full min-h-[500px]">
  <Map
   mapLib={mapboxgl}
    initialViewState={{
      latitude: -1.286389, // Default to Nairobi or your preference
      longitude: 36.817223,
      zoom: 13
    }}
    mapStyle="mapbox://styles/mapbox/streets-v12" // Or 'mapbox://styles/mapbox/dark-v11'
    mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
    onClick={(e) => {
      // Logic: If user clicks the map, we add a checkpoint at those coords
      const { lng, lat } = e.lngLat;
      handleMapClick(lat, lng);
    }}
  >
    <NavigationControl position="bottom-right" />

    {/* Render Markers for every checkpoint in state */}
    {gameData.checkpoints?.map((cp, idx) => (
      <Marker 
        key={cp.id} 
        latitude={cp.location.lat} 
        longitude={cp.location.lng}
        anchor="bottom"
        onClick={(e) => {
          e.originalEvent.stopPropagation();
          setSelectedCheckpointId(cp.id);
        }}
      >
        <div className={`cursor-pointer group flex flex-col items-center`}>
          {/* Custom Marker UI */}
          <div className={`px-2 py-1 rounded-lg text-[10px] font-bold text-white mb-1 shadow-md transition-transform group-hover:scale-110 ${
            selectedCheckpointId === cp.id ? 'bg-blue-600' : 'bg-gray-800'
          }`}>
            {idx + 1}
          </div>
          <MapPin 
            size={30} 
            className={`${
              selectedCheckpointId === cp.id ? 'text-blue-600' : 'text-gray-600'
            } drop-shadow-lg`} 
            fill="currentColor" 
          />
        </div>
      </Marker>
    ))}
  </Map>

  {/* Overlay Help Text */}
  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 px-4 py-2 rounded-xl backdrop-blur shadow-sm border dark:border-gray-800 pointer-events-none">
    <p className="text-xs font-bold text-gray-600 dark:text-gray-300 flex items-center gap-2">
      <MapPin size={14} className="text-blue-500" /> Click the map to place a checkpoint
    </p>
  </div>
</div>

          {/* CHECKPOINT LIST & DETAILS (COL 9-12) */}
          <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden">
            
            {/* List Sidebar */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Route Plan</h3>
              
              {gameData.checkpoints?.map((cp, idx) => (
                <div 
                  key={cp.id}
                  onClick={() => setSelectedCheckpointId(cp.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer group ${
                    selectedCheckpointId === cp.id 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md' 
                    : 'border-transparent bg-white dark:bg-gray-900 hover:border-gray-200 dark:hover:border-gray-700'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        selectedCheckpointId === cp.id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-bold">{cp.title || "Untitled Point"}</p>
                        <p className="text-xs text-gray-500">{cp.verificationType} • {cp.points} pts</p>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteCheckpoint(cp.id); }}
                      className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {gameData.checkpoints?.length === 0 && (
                <div className="text-center py-10 border-2 border-dashed rounded-2xl border-gray-200 dark:border-gray-800 text-gray-400">
                  No checkpoints yet.
                </div>
              )}
            </div>

            {/* Active Editor Panel */}
            {activeCheckpoint && (
              <div className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10">
                <div className="flex justify-between items-center mb-4">
                   <h4 className="font-bold text-blue-600 uppercase text-xs tracking-tighter">Edit Checkpoint</h4>
                   <button onClick={() => setSelectedCheckpointId(null)} className="text-gray-400 hover:text-gray-600">×</button>
                </div>
                <div className="space-y-4">
                  <input 
                    className="w-full p-2 bg-gray-50 dark:bg-gray-800 rounded-lg font-bold outline-none border focus:border-blue-500"
                    value={activeCheckpoint.title}
                    onChange={(e) => updateCheckpoint(activeCheckpoint.id, 'title', e.target.value)}
                    placeholder="Checkpoint Title"
                  />
                  <textarea 
                    className="w-full p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm outline-none border h-20"
                    value={activeCheckpoint.clue}
                    onChange={(e) => updateCheckpoint(activeCheckpoint.id, 'clue', e.target.value)}
                    placeholder="Enter the clue for players..."
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <select 
                      className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-xs font-bold border"
                      value={activeCheckpoint.verificationType}
                      onChange={(e) => updateCheckpoint(activeCheckpoint.id, 'verificationType', e.target.value)}
                    >
                      <option value="photo">Photo Proof</option>
                      <option value="gps">GPS Check-in</option>
                      <option value="riddle">Solve Riddle</option>
                    </select>
                    <input 
                      type="number"
                      className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-xs font-bold border"
                      value={activeCheckpoint.points}
                      onChange={(e) => updateCheckpoint(activeCheckpoint.id, 'points', parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {step === 3 && (
           <div className="max-w-4xl mx-auto py-10 grid grid-cols-1 md:grid-cols-2 gap-12 animate-in fade-in zoom-in duration-500">
      
      {/* LEFT: Game Summary Cards */}
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Review your game</h2>
          <p className="text-gray-500">Check everything is correct before going live.</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border dark:border-gray-800 shadow-sm">
          <h3 className="font-bold mb-4 flex items-center gap-2 underline decoration-blue-500 underline-offset-4">
             Rules Summary
          </h3>
          <ul className="space-y-3">
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Progression</span>
              <span className="font-bold">{gameData.settings.isSequential ? 'Sequential' : 'Free Roam'}</span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Verifications</span>
              <span className="font-bold">
                {[
                  gameData.settings.requirePhotoProof && 'Photo',
                  gameData.settings.requireGpsProof && 'GPS'
                ].filter(Boolean).join(' + ') || 'None'}
              </span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-gray-500">Max Team Size</span>
              <span className="font-bold">{gameData.settings.maxTeamSize} Players</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border dark:border-gray-800 shadow-sm">
          <h3 className="font-bold mb-4 flex items-center gap-2 underline decoration-red-500 underline-offset-4">
             Route Detail
          </h3>
          <div className="space-y-4">
            {gameData.checkpoints.map((cp, i) => (
              <div key={cp.id} className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900 text-red-600 flex items-center justify-center text-xs font-bold mt-1 shrink-0">
                  {i + 1}
                </div>
                <div>
                  <p className="font-bold text-sm">{cp.title}</p>
                  <p className="text-xs text-gray-400 line-clamp-1 italic">"{cp.clue}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: THE "PHONE MOCKUP" PREVIEW */}
      <div className="flex justify-center">
        <div className="w-[320px] h-[600px] bg-black rounded-[3rem] p-3 shadow-2xl border-[8px] border-gray-800 relative">
          {/* Internal Screen */}
          <div className="w-full h-full bg-white dark:bg-gray-950 rounded-[2rem] overflow-hidden relative flex flex-col">
            
            {/* App Top Bar */}
            <div className="h-24 bg-blue-600 p-6 pt-10 text-white">
              <p className="text-[10px] opacity-70 uppercase font-bold tracking-widest">Ongoing Mission</p>
              <h4 className="font-bold truncate">{gameData.name}</h4>
            </div>

            {/* App Content */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              <div className="flex justify-center py-4">
                <span className="text-6xl">{gameData.icon}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl text-center">
                   <p className="text-[10px] text-gray-400 uppercase">Difficulty</p>
                   <p className="text-xs font-bold">{gameData.difficulty}</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl text-center">
                   <p className="text-[10px] text-gray-400 uppercase">Points</p>
                   <p className="text-xs font-bold">
                    {gameData.checkpoints.reduce((acc, curr) => acc + curr.points, 0)} pts
                   </p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl">
                <p className="text-[10px] text-blue-600 font-bold mb-1 uppercase tracking-tighter">Current Clue</p>
                <p className="text-xs leading-relaxed italic">
                  "{gameData.checkpoints[0]?.clue || "No clues added yet..."}"
                </p>
              </div>

              <div className="pt-4 space-y-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase">Your Progress</p>
                <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-blue-600"></div>
                </div>
                <p className="text-[10px] text-right text-gray-500 font-bold">1 of {gameData.checkpoints.length} Tasks</p>
              </div>
            </div>

            {/* App Bottom Button */}
            <div className="p-4 border-t dark:border-gray-800">
               <button className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md">
                 Start Game
               </button>
            </div>
          </div>

          {/* Camera Notch UI */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
      )}
      


    </div>
  );
}

// Reusable Components
function ToggleRow({ label, desc, checked, onChange, icon }: any) {
  return (
    <div className="flex items-center justify-between py-4 border-b last:border-0 dark:border-gray-800">
      <div className="flex items-center gap-3">
        {icon && <div className="text-gray-400">{icon}</div>}
        <div>
          <p className="font-bold text-gray-900 dark:text-white">{label}</p>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <div className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
      </label>
    </div>
  );
}

