import React, { useState } from 'react'

export default function Library({ tracks, currentIndex, onSelect }){
  const [q, setQ] = useState('')

  const filtered = tracks.filter(t =>
    t.title.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <aside className="library">
      <div className="search">
        <input placeholder="Search songs" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <ul className="track-list">
        {filtered.map((t,_) => (
          <li
            key={t.id}
            className={tracks[currentIndex] && tracks[currentIndex].id === t.id ? 'active' : ''}
            onClick={() => onSelect(tracks.findIndex(tt => tt.id === t.id))}
          >
            <div className="title">{t.title}</div>
            <div className="artist">{t.artist}</div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
