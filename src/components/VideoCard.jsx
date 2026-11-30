import { Play } from 'lucide-react';

export default function VideoCard({ 
  title, 
  characterRole, 
  youtubeId, 
  onSelect,
  borderColor = "border-pink-500", 
  shadowColor = "rgba(236,72,153,1)", 
  tagBg = "bg-pink-400" 
}) {
  // Automatically grabs YouTube's standard HD thumbnail
  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`text-left group bg-indigo-900 rounded-2xl border-4 ${borderColor} shadow-[6px_6px_0px_0px] ${shadowColor} hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all overflow-hidden flex flex-col cursor-pointer`}
    >
      {/* Thumbnail Preview with Play Button Overlay */}
      <div className="relative w-full aspect-video bg-indigo-950 overflow-hidden">
        <img 
          src={thumbnailUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-indigo-950/20 group-hover:bg-transparent transition-colors flex items-center justify-center">
          <div className="p-4 rounded-2xl bg-yellow-400 text-indigo-950 border-4 border-indigo-950 shadow-[4px_4px_0px_0px_rgba(236,72,153,1)] group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 fill-current" />
          </div>
        </div>
      </div>

      {/* Video Details */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-3">
        <div>
          <span className={`inline-block text-xs font-black uppercase text-indigo-950 px-3 py-1 rounded-md ${tagBg} mb-2`}>
            {`Role: ${characterRole}`}
          </span>
          <h3 className="font-heading text-lg text-white font-bold leading-snug group-hover:text-yellow-400 transition-colors">
            {title}
          </h3>
        </div>
      </div>
    </button>
  );
}