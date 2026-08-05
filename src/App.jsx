import React, { useState } from 'react'
import Player from './components/Player'
import Library from './components/Library'
import AddSong from './components/AddSong'

const initialTracks = [
  {
    id: 1,
    title: 'Sample 1',
    src: 'songs/sample.mp3',
  },
  {
    id: 2,
    title: 'Sample 2',
    src: 'songs/sample2.mp3',
  },
]

export default function App(){
  const [tracks, setTracks] = useState(initialTracks)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleSelect = (index) => {
    setCurrentIndex(index)
    setIsPlaying(true)
  }

  const handleNext = () => setCurrentIndex((i) => (i+1) % tracks.length)
  const handlePrev = () => setCurrentIndex((i) => (i-1 + tracks.length) % tracks.length)

  return (
    <div className="app">
      <header>
        <h1>Music Player</h1>
      </header>
      <main>
        <Library tracks={tracks} currentIndex={currentIndex} onSelect={handleSelect} /><br/>
        <Player
          track={tracks[currentIndex]}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      
      </main>
    </div>
  )
}