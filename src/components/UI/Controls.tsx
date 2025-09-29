import React from 'react';
import { RotateCcw, Zap, Settings, Info } from 'lucide-react';

export function Controls() {
  return (
    <div className="absolute top-6 left-6 z-10">
      <div className="flex flex-col gap-3">
        {/* Logo/Titre */}
        <div className="backdrop-blur-md bg-black/30 rounded-2xl px-6 py-3 border border-white/20">
          <h1 className="text-white font-bold text-lg flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            GeoSphere
          </h1>
          <p className="text-white/70 text-xs">Carrousels Géodésiques</p>
        </div>

        {/* Contrôles */}
        <div className="backdrop-blur-md bg-black/30 rounded-2xl p-3 border border-white/20">
          <div className="flex flex-col gap-2">
            <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-white/10">
              <RotateCcw className="w-4 h-4" />
              Réinitialiser
            </button>
            <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-white/10">
              <Settings className="w-4 h-4" />
              Paramètres
            </button>
            <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-white/10">
              <Info className="w-4 h-4" />
              Aide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}