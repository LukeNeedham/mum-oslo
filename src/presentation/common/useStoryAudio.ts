'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const slowRate = 0.75

/**
 * Plays the audio of one page, on request only. The pre-recorded file is tried first; when there is none (or it cannot be
 * played) the phrase is read by the browser's own Norwegian voice instead. `play` says whether sound started.
 */
export function useStoryAudio(audioUrl: string, phrase: string) {
  const [slow, setSlow] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const stop = useCallback(() => {
    audioRef.current?.pause()
    audioRef.current = null
    if (typeof window !== 'undefined' && 'speechSynthesis' in window)
      window.speechSynthesis.cancel()
    setPlaying(false)
  }, [])

  useEffect(() => stop, [stop])

  const speak = useCallback(
    (rate: number) => {
      if (!('speechSynthesis' in window)) return false
      const utterance = new SpeechSynthesisUtterance(phrase.replace(/[«»]/g, ''))
      utterance.lang = 'nb-NO'
      utterance.rate = rate
      utterance.onend = () => setPlaying(false)
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
      setPlaying(true)
      return true
    },
    [phrase],
  )

  const play = useCallback(async () => {
    stop()
    const rate = slow ? slowRate : 1
    const audio = new Audio(audioUrl)
    audio.playbackRate = rate
    audio.preservesPitch = true
    audio.onended = () => setPlaying(false)
    audioRef.current = audio
    setPlaying(true)
    try {
      await audio.play()
      return true
    } catch (error) {
      audioRef.current = null
      setPlaying(false)
      // The browser refused to start sound without a tap: the caller shows a button. Anything else: no file, so speak.
      if (error instanceof DOMException && error.name === 'NotAllowedError') return false
      return speak(rate)
    }
  }, [audioUrl, slow, speak, stop])

  const toggleSlow = useCallback(() => setSlow((value) => !value), [])

  return { slow, playing, play, toggleSlow }
}
