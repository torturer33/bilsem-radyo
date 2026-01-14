import { useState, useRef, useCallback, useEffect } from 'react'

// BİLSEM Radyo Stream URL
const DEFAULT_STREAM_URL = 'http://91.99.207.227/listen/bilsem-radyo/radio.mp3'

export function useRadioPlayer(streamUrl = DEFAULT_STREAM_URL) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const audioRef = useRef(null)
  const audioInstanceRef = useRef(null)

  // Audio instance oluştur
  useEffect(() => {
    if (!audioInstanceRef.current) {
      audioInstanceRef.current = new Audio(streamUrl)
      audioInstanceRef.current.crossOrigin = 'anonymous'
      audioInstanceRef.current.volume = volume
      audioInstanceRef.current.preload = 'none'

      // Event listeners
      audioInstanceRef.current.addEventListener('playing', () => {
        setIsPlaying(true)
        setIsLoading(false)
      })

      audioInstanceRef.current.addEventListener('pause', () => {
        setIsPlaying(false)
        setIsLoading(false)
      })

      audioInstanceRef.current.addEventListener('waiting', () => {
        setIsLoading(true)
      })

      audioInstanceRef.current.addEventListener('error', (e) => {
        setError('Bağlantı hatası. Lütfen daha sonra tekrar deneyin.')
        setIsLoading(false)
        setIsPlaying(false)
      })
    }

    return () => {
      if (audioInstanceRef.current) {
        audioInstanceRef.current.pause()
        audioInstanceRef.current.src = ''
      }
    }
  }, [streamUrl])

  // Volume değişikliği
  useEffect(() => {
    if (audioInstanceRef.current) {
      audioInstanceRef.current.volume = volume
    }
  }, [volume])

  // Play/Pause toggle
  const togglePlay = useCallback(async () => {
    if (!audioInstanceRef.current) return

    setError(null)

    if (isPlaying) {
      audioInstanceRef.current.pause()
      setIsPlaying(false)
    } else {
      setIsLoading(true)
      try {
        await audioInstanceRef.current.play()
      } catch (err) {
        if (err.name === 'NotAllowedError') {
          setError('Otomatik oynatma engellendi. Play tuşuna basın.')
        } else {
          setError('Bağlantı hatası. Lütfen daha sonra tekrar deneyin.')
        }
        setIsLoading(false)
      }
    }
  }, [isPlaying])

  // Ses kontrolü
  const handleVolumeChange = useCallback((value) => {
    const newVolume = Math.max(0, Math.min(1, value))
    setVolume(newVolume)
  }, [])

  // Dışa aktarma için ref
  audioRef.current = audioInstanceRef.current

  return {
    isPlaying,
    volume,
    isLoading,
    error,
    togglePlay,
    handleVolumeChange,
    audioRef
  }
}
