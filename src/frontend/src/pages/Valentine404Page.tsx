import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import ConfettiOverlay from '@/components/valentine/ConfettiOverlay';
import EmojiBadge from '@/components/valentine/EmojiBadge';
import { gradients } from '@/lib/valentine/gradients';

type ViewState = '404' | 'valentine' | 'accepted';

export default function Valentine404Page() {
  const [viewState, setViewState] = useState<ViewState>('404');
  const [noClickCount, setNoClickCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [showButtons, setShowButtons] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentGradientIndex, setCurrentGradientIndex] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const currentGradient = gradients[currentGradientIndex];

  const handleRefreshClick = () => {
    setViewState('valentine');
  };

  const handleYesClick = () => {
    setViewState('accepted');
    setShowConfetti(true);

    // Hide buttons after 1 second
    setTimeout(() => {
      setShowButtons(false);
    }, 1000);

    // Stop confetti after 5 seconds
    setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
  };

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);

    // Change gradient to a different one
    setCurrentGradientIndex((prev) => (prev + 1) % gradients.length);

    // Calculate random position within viewport, ensuring button stays fully visible
    if (noButtonRef.current) {
      const button = noButtonRef.current;
      const buttonWidth = button.offsetWidth;
      const buttonHeight = button.offsetHeight;

      const maxX = window.innerWidth - buttonWidth - 40; // 40px padding
      const maxY = window.innerHeight - buttonHeight - 40;

      const randomX = Math.max(20, Math.random() * maxX);
      const randomY = Math.max(20, Math.random() * maxY);

      setNoPosition({ x: randomX, y: randomY });
    }
  };

  // Initialize NO button position on valentine view
  useEffect(() => {
    if (viewState === 'valentine' && noButtonRef.current) {
      const button = noButtonRef.current;
      const rect = button.getBoundingClientRect();
      setNoPosition({ x: rect.left, y: rect.top });
    }
  }, [viewState]);

  const emoji = noClickCount >= 2 ? '😭' : '💔';

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 transition-all duration-700 ease-in-out relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${currentGradient.from}, ${currentGradient.to})`,
      }}
    >
      {showConfetti && <ConfettiOverlay />}

      <div className="w-full max-w-2xl">
        {/* 404 View */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            viewState === '404'
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-95 -translate-y-8 pointer-events-none absolute'
          }`}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center">
            <h1 className="text-8xl font-bold text-rose-400 mb-4">404</h1>
            <p className="text-3xl font-semibold text-gray-700 mb-8">Page Not Found</p>
            <Button
              onClick={handleRefreshClick}
              size="lg"
              className="bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white font-semibold px-8 py-6 text-lg rounded-2xl shadow-lg transition-all duration-300 hover:scale-105"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Valentine View */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            viewState === 'valentine' || viewState === 'accepted'
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-95 translate-y-8 pointer-events-none absolute'
          }`}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center relative">
            <EmojiBadge emoji={emoji} />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 mt-6">
              Will you be my Valentine?
            </h2>

            {/* Buttons Container */}
            {showButtons && viewState !== 'accepted' && (
              <div className="flex gap-6 justify-center items-center relative min-h-[80px]">
                <Button
                  onClick={handleYesClick}
                  size="lg"
                  className="bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white font-semibold px-12 py-6 text-xl rounded-2xl shadow-lg transition-all duration-300 hover:scale-110"
                >
                  YES
                </Button>

                <Button
                  ref={noButtonRef}
                  onClick={handleNoClick}
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-12 py-6 text-xl rounded-2xl shadow-lg transition-all duration-200 hover:scale-105"
                  style={
                    noClickCount > 0
                      ? {
                          position: 'fixed',
                          left: `${noPosition.x}px`,
                          top: `${noPosition.y}px`,
                          zIndex: 50,
                        }
                      : undefined
                  }
                >
                  NO
                </Button>
              </div>
            )}

            {/* Accepted Message */}
            <div
              className={`transition-all duration-700 ease-in-out ${
                viewState === 'accepted'
                  ? 'opacity-100 translate-y-0 max-h-[1000px]'
                  : 'opacity-0 translate-y-4 max-h-0 overflow-hidden'
              }`}
            >
              <div className="mt-8 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 text-left">
                <p className="text-xl font-semibold text-gray-800 mb-4">
                  By clicking YES you agree to:
                </p>
                <ul className="space-y-3 text-lg text-gray-700">
                  <li className="flex items-start">
                    <span className="text-rose-400 mr-3 font-bold">•</span>
                    <span>Yayy!! Finally i win the valentine.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-400 mr-3 font-bold">•</span>
                    <span>Lifetime entertainment and annonyance.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-400 mr-3 font-bold">•</span>
                    <span>I love you my cutie bubu.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-rose-400 mr-3 font-bold">•</span>
                    <span>Deal done!!! No Refund and Return will be initiated!!</span>
                  </li>
                </ul>
                <p className="text-xl font-bold text-rose-500 mt-6 text-center">
                  Effective immediately! 🚀
                </p>
              </div>
            </div>

            {/* Buttons fade out animation */}
            {viewState === 'accepted' && showButtons && (
              <div className="flex gap-6 justify-center items-center opacity-0 transition-opacity duration-1000 pointer-events-none">
                <Button size="lg" className="px-12 py-6 text-xl rounded-2xl">
                  YES
                </Button>
                <Button size="lg" variant="outline" className="px-12 py-6 text-xl rounded-2xl">
                  NO
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
