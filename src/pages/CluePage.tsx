import { Ghost, Sparkles, MapPin, Banana } from 'lucide-react';

interface ContentItem {
  type: string;
  value: string;
  label?: string;
}

interface Clue {
  id: string;
  content: ContentItem[];
  order: number;
}

interface CluePageProps {
  clue: Clue;
}

export default function CluePage({ clue }: CluePageProps) {
  const renderContent = (content: ContentItem) => {
    switch (content.type) {
      case 'text':
        return (
          <p className="text-xl text-gray-700 text-center leading-relaxed font-medium">
            {content.value}
          </p>
        );
      case 'image':
        return (
          <img
            src={content.value}
            alt="Clue"
            className="max-w-full h-auto rounded-lg object-cover"
          />
        );
      case 'video':
        return (
          <iframe
            src={content.value}
            title="Clue video"
            className="w-full h-96 rounded-lg"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      case 'link':
        return (
          <a
            href={content.value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            {content.label || 'Open Link'}
          </a>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-yellow-500 to-amber-600 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10">
          <Ghost className="w-12 h-12 text-white/20 animate-bounce" />
        </div>
        <div className="absolute top-20 right-20">
          <Sparkles className="w-10 h-10 text-white/20 animate-pulse" />
        </div>
        <div className="absolute bottom-20 left-1/4">
          <Ghost className="w-14 h-14 text-white/20 animate-bounce" style={{ animationDelay: '0.1s' }} />
        </div>
        <div className="absolute bottom-32 right-1/3">
          <Sparkles className="w-8 h-8 text-white/20 animate-pulse" style={{ animationDelay: '0.2s' }} />
        </div>

        <div className="absolute top-1/4 right-20 animate-float-banana">
          <Banana className="w-16 h-16 text-yellow-300" />
        </div>
        <div className="absolute bottom-1/3 left-10 animate-float-banana-2">
          <Banana className="w-12 h-12 text-yellow-400" />
        </div>
        <div className="absolute top-1/2 right-1/4 animate-float-banana-3">
          <Banana className="w-14 h-14 text-yellow-200" />
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-2xl w-full relative z-10">
        <div className="flex justify-center mb-6">
          <img
            src="/image.png"
            alt="Ascentic"
            className="h-12 object-contain"
          />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2">
            Ascentic Halloween
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin className="w-5 h-5" />
            <p className="text-lg">Treasure Hunt</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 mb-6 border-2 border-orange-300 shadow-inner">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Ghost className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-gray-800">Clue #{clue.order}</h2>
            </div>
            <Banana className="w-8 h-8 text-yellow-500" />
          </div>

          <div className="space-y-4">
            {clue.content.map((item, idx) => (
              <div key={idx}>
                {renderContent(item)}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
          <Sparkles className="w-4 h-4" />
          <p>Follow the clues to find the treasure</p>
          <Sparkles className="w-4 h-4" />
        </div>

        {clue.order === 19 && (
          <div className="mt-6 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg p-4 text-center animate-pulse">
            <p className="text-white font-bold text-lg">
              Final Clue! The treasure awaits!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
