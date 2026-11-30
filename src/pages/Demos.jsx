import DemoCard from '../components/DemoCard';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';

import { Film, Mic } from 'lucide-react';

import { useState } from 'react';
const COLOR_BANK = [
  { text: "text-pink-500", border: "border-pink-500", bg: "bg-pink-500", shadowColor: "shadow-pink-500"},
  { text: "text-cyan-500", border: "border-cyan-500", bg: "bg-cyan-500", shadowColor: "shadow-cyan-500"},
  { text: "text-amber-500", border: "border-amber-500", bg: "bg-amber-500", shadowColor: "amber-500"},
  { text: "text-fuchsia-500", border: "border-fuchsia-500", bg: "bg-fuchsia-500", shadowColor: "fuchsia-500"},
  { text: "text-emerald-500", border: "border-emerald-500", bg: "bg-emerald-500", shadowColor: "emerald-500"}
]

const VIDEO_ROLES = [
  {
    title: "Parasite Eve II In A Nutshell",
    characterRole: "Kyle Madigan",
    startTime: 563,
    youtubeId: "xA5kyiaokn8"
  },
  {
    title: "Ironroth: Episode 4 - Broken Ties",
    characterRole: "Commander James Felstone",
    startTime: 992,
    youtubeId: "N1VifEgP-V0"
  }
]

export default function Demos() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div>
      {/* HEADER SECTION */}
      <section className="w-full bg-yellow-400 text-indigo-950 py-16 border-b-4 border-indigo-950">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">DEMOS & FEATURED WORK</h1>
          <p className="text-lg font-bold text-indigo-900 mt-2">Listen to character audio reels or watch featured animation and game clips.</p>
        </div>
      </section>

      {/* AUDIO DEMOS SECTION */}
      <section className="w-full bg-indigo-950 py-16 border-b-4 border-indigo-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 flex items-center gap-3">
            <Mic className="w-8 h-8 text-yellow-400" />
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              AUDIO REELS
            </h2>
          </div>
          <div className="w-full rounded-xl bg-white/25 border-2 border-white p-8 flex items-center">
            <h2 className="mx-auto text-xl md:text-3xl font-black uppercase tracking-tight text-white/50">
              COMING SOON!
            </h2>
          </div>
{/*
          <div className="grid gap-8 md:grid-cols-2">
            <DemoCard 
              title="ANIMATION & CARTOONS" 
              description="High-energy heroes, quirky sidekicks, and expressive cartoon voices."
              audioSrc="/demos/animation-reel.mp3" 
            />
            <DemoCard 
              title="VIDEO GAMES & CREATURES" 
              description="Dark villains, battle grunts, monsters, and tactical sci-fi leads."
              audioSrc="/demos/gaming-reel.mp3" 
              borderColor="border-cyan-400" 
              shadowColor="rgba(250, 204, 21,1)" 
            />
          </div>
          */}
        </div>
      </section>

      {/* FEATURED VIDEO WORK SECTION */}
      <section className="w-full bg-indigo-900/50 py-16 border-b-4 border-indigo-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 flex items-center gap-3">
            <Film className="w-8 h-8 text-pink-400" />
            <div>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
                VIDEO SHOWCASE
              </h2>
              <p className="text-indigo-200 font-bold text-sm mt-1">See my vocal performances in action on released projects.</p>
            </div>
          </div>

          {/* Responsive Video Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/*map function for video grid*/}
            {VIDEO_ROLES.map((item, idx) => {
                const color = COLOR_BANK[idx % COLOR_BANK.length];
                return (
               <VideoCard 
              title={item.title}
              characterRole={item.characterRole}
              youtubeEmbedUrl={item.youtubeEmbedUrl}
              borderColor={color.border}
              shadowColor={color.shadowColor}
              tagBg={color.bg}
              youtubeId={item.youtubeId}

              onSelect={() => setActiveVideo(item)}
            />
              )})}
             
          </div>
        </div>
        <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
      </section>
    </div>
  );
}