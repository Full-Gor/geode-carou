import React, { Suspense } from 'react';
import { Scene3D } from './components/Scene3D';
import { Controls } from './components/UI/Controls';
import { LoadingScreen } from './components/UI/LoadingScreen';

function App() {
  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Effets de fond */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Interface utilisateur */}
      <Controls />

      {/* Instructions */}
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <div className="backdrop-blur-md bg-black/30 rounded-2xl p-4 border border-white/20 text-center">
          <p className="text-white/80 text-sm">
            <span className="text-cyan-400 font-semibold">Clic et glisser</span> pour explorer • 
            <span className="text-purple-400 font-semibold ml-2">Molette</span> pour zoomer • 
            <span className="text-pink-400 font-semibold ml-2">Cartes</span> tournent indépendamment
          </p>
        </div>
      </div>

      {/* Scène 3D */}
      <Suspense fallback={<LoadingScreen />}>
        <Scene3D />
      </Suspense>
    </div>
  );
}

export default App;