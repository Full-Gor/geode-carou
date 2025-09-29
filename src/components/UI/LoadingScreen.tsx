import React from 'react';
import { Loader } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <Loader className="w-16 h-16 text-cyan-400 animate-spin mx-auto" />
          <div className="absolute inset-0 bg-cyan-400/20 rounded-full animate-ping" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Chargement...</h2>
        <p className="text-white/70">Initialisation de l'univers géodésique</p>
      </div>
    </div>
  );
}