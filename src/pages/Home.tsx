import { Ghost, Sparkles, Target, MapPin } from 'lucide-react';
import cluesData from '../clues.json';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-yellow-500 to-amber-600 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            <Ghost className="w-10 h-10 text-white/10" />
          </div>
        ))}
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 max-w-4xl w-full relative z-10">
        <div className="flex justify-center mb-8">
          <img
            src="/image.png"
            alt="Ascentic"
            className="h-16 object-contain"
          />
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-4">
            Ascentic Halloween
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
            <Target className="w-6 h-6 text-orange-600" />
            <p className="text-2xl font-semibold">Treasure Hunt</p>
            <Target className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Welcome to the spooky treasure hunt! Scan the QR codes to unlock clues and follow the trail to discover the hidden treasure.
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 mb-8 border-2 border-orange-300">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Ghost className="w-6 h-6 text-orange-600" />
            <h2 className="text-2xl font-bold text-gray-800">How to Play</h2>
            <Ghost className="w-6 h-6 text-orange-600" />
          </div>
          <ol className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                1
              </span>
              <span className="pt-1">Find and scan a QR code to reveal your first clue</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                2
              </span>
              <span className="pt-1">Solve the clue to discover the location of the next QR code</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                3
              </span>
              <span className="pt-1">Continue following the trail through all {cluesData.clues.length} clues</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                4
              </span>
              <span className="pt-1">The final clue will lead you to the golden treasure!</span>
            </li>
          </ol>
        </div>

        <div className="flex items-center justify-center gap-3 text-gray-600">
          <Sparkles className="w-5 h-5 text-yellow-600" />
          <p className="text-lg font-medium">
            <MapPin className="w-5 h-5 inline mr-1 text-orange-600" />
            {cluesData.clues.length} Clues Await
          </p>
          <Sparkles className="w-5 h-5 text-yellow-600" />
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Happy Halloween from the Ascentic team! 🎃
          </p>
        </div>
      </div>
    </div>
  );
}
