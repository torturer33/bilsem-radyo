import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'

const DEFAULT_STREAM_URL = 'http://91.99.207.227/listen/bilsem-radyo/radio.mp3'

const RadioPlayerContext = createContext(null)

export function RadioPlayerProvider({ children, streamUrl = DEFAULT_STREAM_URL }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const audioInstanceRef = useRef(null)

  // Tek bir Audio instance oluştur - sadece bir kez çalışır
  useEffect(() => {
    if (!audioInstanceRef.current) {
      audioInstanceRef.current = new Audio(streamUrl)
      audioInstanceRef.current.crossOrigin = 'anonymous'
      audioInstanceRef.current.volume = volume
      audioInstanceRef.current.preload = 'none'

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
        console.error('Audio Error:', e)
        console.error('Audio Element Error Code:', audioInstanceRef.current?.error)
        console.error('Audio Current Src:', audioInstanceRef.current?.src)
        setError('Bağlantı hatası. Lütfen daha sonra tekrar deneyin.')
        setIsLoading(false)
        setIsPlaying(false)
      })
    }

    // Cleanup'da src'i TEMİZLEME - sadece pause yap
    return () => {
      if (audioInstanceRef.current) {
        audioInstanceRef.current.pause()
      }
    }
  }, [streamUrl])

  const handleVolumeChange = useCallback((value) => {
    const newVolume = Math.max(0, Math.min(1, value))
    setVolume(newVolume)
    if (audioInstanceRef.current) {
      audioInstanceRef.current.volume = newVolume
    }
  }, [])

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
        console.error('Play Error:', err)
        console.error('Error Name:', err.name)
        console.error('Error Message:', err.message)
        if (err.name === 'NotAllowedError') {
          setError('Otomatik oynatma engellendi. Play tuşuna basın.')
        } else {
          setError('Bağlantı hatası. Lütfen daha sonra tekrar deneyin.')
        }
        setIsLoading(false)
      }
    }
  }, [isPlaying])

  const value = {
    isPlaying,
    volume,
    isLoading,
    error,
    togglePlay,
    handleVolumeChange,
    audioRef: audioInstanceRef
  }

  return (
    <RadioPlayerContext.Provider value={value}>
      {children}
    </RadioPlayerContext.Provider>
  )
}

export function useRadioPlayerContext() {
  const context = useContext(RadioPlayerContext)
  if (!context) {
    throw new Error('useRadioPlayerContext must be used within RadioPlayerProvider')
  }
  return context
}
