import { useState, useEffect, useCallback } from 'react'

// BİLSEM Radyo AzuraCast API URL
const DEFAULT_API_URL = 'http://91.99.207.227/api/station/bilsem-radyo/nowplaying'

export function useNowPlaying(apiUrl = DEFAULT_API_URL) {
  const [nowPlaying, setNowPlaying] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchNowPlaying = useCallback(async () => {
    try {
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('API yanıt vermedi')
      }

      const data = await response.json()

      // AzuraCast API formatını parse et
      const parsedData = {
        station: data.station?.name || 'BİLSEM Radyo',
        song: {
          title: data.now_playing?.song?.title || 'Yayın Hazırlanıyor',
          artist: data.now_playing?.song?.artist || data.now_playing?.song?.text || 'BİLSEM Radyo',
          art: data.now_playing?.song?.art || null
        },
        dj: data.live?.streamer_name || null,
        isLive: data.live?.is_live || false,
        listeners: data.listeners?.current || 0,
        isOnline: data.is_online || false
      }

      setNowPlaying(parsedData)
      setError(null)
    } catch (err) {
      setError(err.message)
      // Fallback demo data
      setNowPlaying({
        station: 'BİLSEM Radyo',
        song: {
          title: 'Canlı Yayın',
          artist: 'BİLSEM Radyo',
          art: null
        },
        dj: null,
        isLive: true,
        listeners: 0,
        isOnline: true
      })
    } finally {
      setLoading(false)
    }
  }, [apiUrl])

  useEffect(() => {
    // İlk yükleme
    fetchNowPlaying()

    // 30 saniyede bir güncelle
    const interval = setInterval(fetchNowPlaying, 30000)

    return () => clearInterval(interval)
  }, [fetchNowPlaying])

  return {
    nowPlaying,
    loading,
    error,
    refetch: fetchNowPlaying
  }
}
