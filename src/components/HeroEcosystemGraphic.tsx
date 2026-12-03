import React from 'react';
import { Clapperboard, CloudUpload, Code2, Folder, TrendingUp, Sparkles } from 'lucide-react';
import { VKLogo } from './VKLogo';

export const HeroEcosystemGraphic: React.FC = () => {
  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-[380px] items-center justify-center sm:h-[340px]">
      {/* Soft Yellow Radial Glow */}
      <div className="absolute h-64 w-64 rounded-full bg-[#FFE500]/25 blur-2xl" />

      {/* Orbit Ring */}
      <div className="absolute h-56 w-72 -rotate-12 rounded-[100%] border-4 border-[#FFE500]/80 shadow-[0_0_24px_rgba(255,229,0,0.45)]" />

      {/* Center VK Hub Tile */}
      <div className="relative z-10 flex h-28 w-28 -rotate-6 items-center justify-center rounded-3xl bg-[#171923] shadow-2xl ring-4 ring-[#FFE500]/30">
        <VKLogo size="lg" lightV />
      </div>

      {/* Floating App Tiles matching template */}
      <div className="absolute left-6 top-5 flex h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg">
        <Clapperboard className="h-7 w-7" />
      </div>

      <div className="absolute right-10 top-3 flex h-14 w-14 rotate-6 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg">
        <CloudUpload className="h-7 w-7" />
      </div>

      <div className="absolute right-2 top-28 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg">
        <Code2 className="h-7 w-7" />
      </div>

      <div className="absolute bottom-6 left-6 flex h-14 w-14 -rotate-6 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-lg">
        <Folder className="h-7 w-7" />
      </div>

      <div className="absolute bottom-4 right-10 flex h-14 w-14 rotate-6 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg">
        <TrendingUp className="h-7 w-7" />
      </div>

      <Sparkles className="absolute left-20 top-24 h-5 w-5 text-[#FFE500]" />
      <Sparkles className="absolute bottom-14 right-4 h-5 w-5 text-[#FFE500]" />
    </div>
  );
};
