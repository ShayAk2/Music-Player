import React, { useRef, useEffect, useState } from 'react'

function formatTime(seconds){
  if (!seconds || isNaN(seconds)) return '0:00'
  const m = Math.floor(seconds/60)
  const s = Math.floor(seconds%60).toString().padStart(2,'0')
  return `${m}:${s}`
}

export default function Player({ track, isPlaying, setIsPlaying, onNext, onPrev }){
  const audioRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if(!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  useEffect(() => {
    const audio = audioRef.current
    if(!audio) return
    setProgress(0)
    audio.pause()
    audio.load()
    const tryPlay = async () => {
      if(isPlaying){
        try { await audio.play() } catch(e) { console.log('Playback failed:', e)}
      }
    }
    tryPlay()
  }, [track])

  useEffect(() => {
    const audio = audioRef.current;
    if(!audio) return
    if(isPlaying){
      audio.play().catch(()=>{})
    } else {
      audio.pause()
    }
  }, [isPlaying])

  const onTimeUpdate = () => {
    const audio = audioRef.current
    setProgress(audio.currentTime)
    setDuration(audio.duration || 0)
  }

  const onSeek = (e) => {
    const val = Number(e.target.value)
    audioRef.current.currentTime = val
    setProgress(val);
  }

  const togglePlay = () => setIsPlaying(p => !p)

  const onEnded = () => {
    onNext()
  }

  return (
    <div className="player">
      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={() => setDuration(audioRef.current.duration || 0)}
        onEnded={onEnded}
      >
        <source src={track.src} />
        Audio not supported
      </audio>

      <div className="now">
        <div className="track-title">
          <strong>{track.title}</strong>
        </div>
        <div className="controls">
          <button onClick={onPrev} title="Previous">⏮️</button>
          <button onClick={togglePlay} title="Play/Pause">{isPlaying ? '⏸️' : '▶️'}</button>
          <button onClick={onNext} title="Next">⏭️</button>
        </div>

        <div className="progress">
          <span>{formatTime(progress)}</span>
          <input
            type="range"
            min={0}
            max={isNaN(duration)?0:duration}
            value={progress}
            step="0.01"
            onChange={onSeek}
          />
          <span>{formatTime(duration)}</span>
        </div>

        <div className="volume">
          <button onClick={() => setMuted(m => !m)}>{muted ? '🔇' : '🔊'}</button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false) }}
          />
        </div>
      </div>
    </div>
  )
}
