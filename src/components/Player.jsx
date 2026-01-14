import { Play, Pause, Volume2, VolumeX, Radio } from 'lucide-react'
import { useRadioPlayerContext } from '../contexts/RadioPlayerContext'
import NowPlaying from './NowPlaying'
import { useState } from 'react'

export default function Player({ className = '' }) {
  const { isPlaying, volume, isLoading, error, togglePlay, handleVolumeChange } = useRadioPlayerContext()
  const [showVolume, setShowVolume] = useState(false)

  return (
    <div className={`bg-bg-secondary rounded-2xl p-6 border border-white/10 ${className}`}>
      {/* Header - Canlı Yayın Badge */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
          </span>
          <span className="text-accent font-semibold text-sm tracking-wide">CANLI YAYIN</span>
        </div>
        <div className="flex items-center gap-1 text-text-secondary">
          <Radio className="w-4 h-4" />
          <span className="text-xs">BİLSEM Radyo</span>
        </div>
      </div>

      {/* Now Playing */}
      <div className="mb-6">
        <NowPlaying />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-4">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          disabled={isLoading}
          className={`
            flex-1 py-4 rounded-xl font-semibold text-lg
            flex items-center justify-center gap-2
            transition-all duration-300
            ${isPlaying
              ? 'bg-bg-primary text-white hover:bg-white/5'
              : 'bg-accent text-white hover:bg-accent-glow glow-red-hover'
            }
            ${isLoading ? 'opacity-70 cursor-wait' : 'cursor-pointer'}
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Bağlanıyor...</span>
            </>
          ) : isPlaying ? (
            <>
              <Pause className="w-6 h-6" />
              <span>Duraklat</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6 ml-1" />
              <span>Dinle</span>
            </>
          )}
        </button>

        {/* Volume Control */}
        <div className="relative">
          <button
            onClick={() => setShowVolume(!showVolume)}
            className="w-12 h-12 bg-bg-primary rounded-xl flex items-center justify-center text-text-secondary hover:text-white transition-colors"
            aria-label="Ses Kontrolü"
          >
            {volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Volume Slider */}
          {showVolume && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-3 bg-bg-secondary rounded-xl border border-white/10 shadow-xl">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-32"
                aria-label="Ses Seviyesi"
              />
              <div className="text-center text-xs text-text-secondary mt-1">
                {Math.round(volume * 100)}%
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stream Quality Indicator */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-secondary">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span>128 kbps MP3 Stream</span>
      </div>
    </div>
  )
}
