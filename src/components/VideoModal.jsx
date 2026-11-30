import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [video, onClose]);

  if (!video) return null;

  // Build embed URL with autoplay and optional start timestamp (in seconds)
  const embedSrc = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0${
    video.startTime ? `&start=${video.startTime}` : ''
  }`;

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 bg-indigo-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="relative w-full max-w-4xl bg-indigo-900 rounded-3xl border-4 border-yellow-400 overflow-hidden"
        style={{ boxShadow: '10px 10px 0px 0px #ec4899' }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-indigo-950 border-b-4 border-indigo-900 gap-4">
          <div className="min-w-0">
            <span className="text-xs font-black uppercase text-pink-400 block">
              Role: {video.characterRole}
            </span>
            <h3 className="font-heading text-base sm:text-lg text-white truncate">
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="shrink-0 p-2 rounded-xl bg-pink-500 hover:bg-pink-400 text-indigo-950 border-2 border-white shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Embedded YouTube Player */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={embedSrc}
            title={video.title}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}