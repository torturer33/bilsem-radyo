import { Play, Download, Calendar, Clock } from 'lucide-react'
import { useState } from 'react'

// Demo podcast verileri - implementasyon sırasında güncellenecek
const podcasts = [
  {
    id: 1,
    title: 'Bilim Dünyası #12 - Yapay Zeka',
    description: 'Yapay zeka teknolojisi ve geleceğimiz hakkında konuştuk.',
    date: '12 Ocak 2025',
    duration: '45:30',
    audioUrl: '/podcast/bilim-12.mp3',
    cover: null
  },
  {
    id: 2,
    title: 'Müzik Sohbetleri #8 - Rock Tarihi',
    description: 'Türk rock müziğinin tarihçesi ve önemli isimler.',
    date: '10 Ocak 2025',
    duration: '38:15',
    audioUrl: '/podcast/muzik-8.mp3',
    cover: null
  },
  {
    id: 3,
    title: 'Kitap Incelemesi #5 - Dönüşüm',
    description: 'Franz Kafka\'nın Dönüşüm adlı eseri üzerine inceleme.',
    date: '8 Ocak 2025',
    duration: '52:00',
    audioUrl: '/podcast/kitap-5.mp3',
    cover: null
  },
  {
    id: 4,
    title: 'Röportaj - Matematik Öğretmenimiz',
    description: 'Matematik olimpiyatları ve başarı hikayeleri.',
    date: '5 Ocak 2025',
    duration: '41:20',
    audioUrl: '/podcast/roportaj-1.mp3',
    cover: null
  },
  {
    id: 5,
    title: 'Bilim Dünyası #11 - Uzay Keşifleri',
    description: 'James Webb teleskobundan gelen görüntüler ve uzay araştırmaları.',
    date: '3 Ocak 2025',
    duration: '48:45',
    audioUrl: '/podcast/bilim-11.mp3',
    cover: null
  },
  {
    id: 6,
    title: 'Spor Saati #2 - Voleybol Turnuvası',
    description: 'Okulumuz voleybol turnuvası özel röportaj.',
    date: '1 Ocak 2025',
    duration: '35:00',
    audioUrl: '/podcast/spor-2.mp3',
    cover: null
  },
]

export default function Podcast() {
  const [playingId, setPlayingId] = useState(null)

  const togglePlay = (id) => {
    if (playingId === id) {
      setPlayingId(null)
    } else {
      setPlayingId(id)
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Podcast<span className="text-accent">lerimiz</span>
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Kaçırdığınız programları podcast olarak dinleyebilirsiniz.
          </p>
        </div>

        {/* Podcast List */}
        <div className="space-y-4">
          {podcasts.map((podcast) => (
            <PodcastCard
              key={podcast.id}
              podcast={podcast}
              isPlaying={playingId === podcast.id}
              onPlay={() => togglePlay(podcast.id)}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-bg-secondary text-white rounded-xl border border-white/10 hover:border-accent/30 transition-all font-medium">
            Daha Fazla Yükle
          </button>
        </div>
      </div>
    </div>
  )
}

function PodcastCard({ podcast, isPlaying, onPlay }) {
  return (
    <div className={`bg-bg-secondary rounded-2xl p-6 border transition-all ${
      isPlaying ? 'border-accent/50 bg-accent/5' : 'border-white/5 hover:border-white/10'
    }`}>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Cover / Play Button */}
        <div className="flex-shrink-0">
          <button
            onClick={onPlay}
            className={`
              w-16 h-16 rounded-xl flex items-center justify-center
              transition-all duration-300
              ${isPlaying
                ? 'bg-accent text-white glow-red'
                : 'bg-accent/10 text-accent hover:bg-accent hover:text-white'
              }
            `}
          >
            {isPlaying ? (
              <div className="flex items-end gap-0.5 h-5">
                <span className="w-1 bg-white animate-pulse" style={{ animationDelay: '0ms', height: '60%' }} />
                <span className="w-1 bg-white animate-pulse" style={{ animationDelay: '150ms', height: '100%' }} />
                <span className="w-1 bg-white animate-pulse" style={{ animationDelay: '300ms', height: '40%' }} />
                <span className="w-1 bg-white animate-pulse" style={{ animationDelay: '450ms', height: '80%' }} />
              </div>
            ) : (
              <Play className="w-6 h-6 ml-0.5" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white mb-1">
            {podcast.title}
          </h3>
          <p className="text-text-secondary text-sm mb-3 line-clamp-2">
            {podcast.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{podcast.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{podcast.duration}</span>
            </div>
          </div>
        </div>

        {/* Download Button */}
        <a
          href={podcast.audioUrl}
          download
          className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg text-text-secondary hover:text-accent hover:bg-accent/10 transition-all"
          aria-label="İndir"
        >
          <Download className="w-5 h-5" />
        </a>
      </div>

      {/* Audio Element */}
      {isPlaying && (
        <audio
          src={podcast.audioUrl}
          autoPlay
          onEnded={() => onPlay()}
          className="w-full mt-4"
        />
      )}
    </div>
  )
}
