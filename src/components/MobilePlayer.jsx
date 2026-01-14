import { useState, useEffect } from 'react'
import { Play, Pause, ChevronUp, Radio } from 'lucide-react'
import { useRadioPlayerContext } from '../contexts/RadioPlayerContext'
import { Link } from 'react-router-dom'

export default function MobilePlayer() {
  const { isPlaying, isLoading, togglePlay } = useRadioPlayerContext()
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)

      // 100px scroll edildikten sonra göster
      setIsVisible(currentScrollY > 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Spacer - içeriğin player'ın altında kalması için */}
      <div className="h-16 md:hidden" />

      {/* Mobile Bottom Player */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-bg-secondary/95 backdrop-blur-md border-t border-white/10 safe-area-bottom">
        <div className="flex items-center gap-3 p-3">
          {/* Play Button */}
          <button
            onClick={togglePlay}
            disabled={isLoading}
            className={`
              w-12 h-12 rounded-full flex items-center justify-center
              transition-all duration-300 flex-shrink-0
              ${isPlaying
                ? 'bg-accent text-white glow-red'
                : 'bg-accent text-white hover:bg-accent-glow'
              }
              ${isLoading ? 'opacity-70 cursor-wait' : 'cursor-pointer'}
            `}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>

          {/* Now Playing Info */}
          <div className="flex-1 min-w-0">
            <Link to="/" className="block">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span className="text-xs text-accent font-medium">CANLI</span>
              </div>
              <p className="text-white text-sm font-medium truncate">BİLSEM Radyo</p>
              <p className="text-text-secondary text-xs truncate">Canlı Yayın</p>
            </Link>
          </div>

          {/* Expand Button */}
          <Link
            to="/"
            className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-white transition-colors flex-shrink-0"
            aria-label="Ana sayfaya git"
          >
            <ChevronUp className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </>
  )
}
