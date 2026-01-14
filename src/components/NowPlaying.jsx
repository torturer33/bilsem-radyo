import { Music, Users, Disc3 } from 'lucide-react'
import { useNowPlaying } from '../hooks/useNowPlaying'

export default function NowPlaying({ compact = false }) {
  const { nowPlaying, loading } = useNowPlaying()

  if (loading && !nowPlaying) {
    return (
      <div className={`flex items-center gap-3 ${compact ? 'text-sm' : ''}`}>
        <div className="w-12 h-12 bg-bg-secondary rounded-lg animate-pulse" />
        <div className="flex-1 space-y-1">
          <div className="h-4 bg-bg-secondary rounded animate-pulse w-3/4" />
          <div className="h-3 bg-bg-secondary rounded animate-pulse w-1/2" />
        </div>
      </div>
    )
  }

  if (!nowPlaying) {
    // Fallback - her zaman bir şey göster
    return (
      <div className={`flex items-center gap-3 ${compact ? 'text-sm' : ''}`}>
        <div className={`flex items-center justify-center rounded-lg bg-accent/20 ${compact ? 'w-10 h-10' : 'w-16 h-16'}`}>
          <Music className={`text-accent ${compact ? 'w-5 h-5' : 'w-8 h-8'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-white truncate ${compact ? 'text-sm' : 'text-base'}`}>
            BİLSEM Radyo
          </h3>
          <p className={`text-text-secondary truncate ${compact ? 'text-xs' : 'text-sm'}`}>
            Canlı Yayın
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${compact ? 'text-sm' : ''}`}>
      {/* Şu An Çalan Başlığı */}
      {!compact && (
        <div className="flex items-center gap-2 text-text-secondary mb-3">
          <Disc3 className="w-4 h-4 animate-spin-slow" />
          <span className="text-sm font-medium">Şu An Çalıyor</span>
        </div>
      )}

      {/* Şarkı Bilgisi */}
      <div className="flex items-center gap-3">
        {/* Album Art */}
        {nowPlaying.song.art ? (
          <img
            src={nowPlaying.song.art}
            alt={nowPlaying.song.title}
            className={`object-cover rounded-lg bg-bg-secondary ${compact ? 'w-10 h-10' : 'w-16 h-16'}`}
          />
        ) : (
          <div className={`flex items-center justify-center rounded-lg bg-accent/20 ${compact ? 'w-10 h-10' : 'w-16 h-16'}`}>
            <Music className={`text-accent ${compact ? 'w-5 h-5' : 'w-8 h-8'}`} />
          </div>
        )}

        {/* Şarkı Detayları */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-white truncate ${compact ? 'text-sm' : 'text-base'}`}>
            {nowPlaying.song.title}
          </h3>
          <p className={`text-text-secondary truncate ${compact ? 'text-xs' : 'text-sm'}`}>
            {nowPlaying.song.artist}
          </p>

          {/* DJ Bilgisi */}
          {nowPlaying.dj && (
            <p className="text-accent text-xs mt-1 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-accent rounded-full animate-pulse" />
              {nowPlaying.dj} Yayında
            </p>
          )}

          {/* Dinleyici Sayısı */}
          {nowPlaying.listeners > 0 && (
            <p className="text-text-secondary text-xs mt-1 flex items-center gap-1">
              <Users className="w-3 h-3" />
              {nowPlaying.listeners} dinleyici
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
