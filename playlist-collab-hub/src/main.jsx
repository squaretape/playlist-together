import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const templates = [
  { id: 'road-trip', title: 'road trip', icon: '🚙', bg: '#a9c9e8', card: '#eef4f8', text: '#243746' },
  { id: 'late-night', title: 'late night', icon: '🌙', bg: '#4b3f72', card: '#ece9f5', text: '#f5f1ff' },
  { id: 'study', title: 'study', icon: '📖', bg: '#e6b980', card: '#f7efe6', text: '#3f2f1f' },
  { id: 'dinner-party', title: 'dinner party', icon: '🍽️', bg: '#b7d3b2', card: '#eef5ec', text: '#273b25' },
  { id: 'morning', title: 'morning', icon: '☀️', bg: '#f4e58a', card: '#fff9e6', text: '#3d3616' },
];

const mockPopularSongs = [
  ['Die With A Smile', 'Lady Gaga & Bruno Mars'], ['Luther', 'Kendrick Lamar & SZA'], ['A Bar Song (Tipsy)', 'Shaboozey'], ['Lose Control', 'Teddy Swims'], ['Espresso', 'Sabrina Carpenter'], ['Beautiful Things', 'Benson Boone'], ['Birds of a Feather', 'Billie Eilish'], ['Not Like Us', 'Kendrick Lamar'], ['I Had Some Help', 'Post Malone feat. Morgan Wallen'], ['Good Luck, Babe!', 'Chappell Roan'], ['Pink Pony Club', 'Chappell Roan'], ['APT.', 'ROSÉ & Bruno Mars'], ['Taste', 'Sabrina Carpenter'], ['Please Please Please', 'Sabrina Carpenter'], ['Too Sweet', 'Hozier'], ['Fortnight', 'Taylor Swift feat. Post Malone'], ['Cruel Summer', 'Taylor Swift'], ['Anti-Hero', 'Taylor Swift'], ['Blinding Lights', 'The Weeknd'], ['Save Your Tears', 'The Weeknd'], ['Starboy', 'The Weeknd feat. Daft Punk'], ['Levitating', 'Dua Lipa'], ['Dance The Night', 'Dua Lipa'], ['Houdini', 'Dua Lipa'], ['As It Was', 'Harry Styles'], ['Watermelon Sugar', 'Harry Styles'], ['Late Night Talking', 'Harry Styles'], ['Bad Habit', 'Steve Lacy'], ['Kill Bill', 'SZA'], ['Snooze', 'SZA'], ['Good Days', 'SZA'], ['Saturn', 'SZA'], ['Redbone', 'Childish Gambino'], ['Pink + White', 'Frank Ocean'], ['Nights', 'Frank Ocean'], ['Japanese Denim', 'Daniel Caesar'], ['Best Part', 'Daniel Caesar feat. H.E.R.'], ['Get You', 'Daniel Caesar feat. Kali Uchis'], ['Telepatía', 'Kali Uchis'], ['See You Again', 'Tyler, The Creator feat. Kali Uchis'], ['EARFQUAKE', 'Tyler, The Creator'], ['No Role Modelz', 'J. Cole'], ['SICKO MODE', 'Travis Scott'], ['goosebumps', 'Travis Scott'], ['FE!N', 'Travis Scott feat. Playboi Carti'], ['NOKIA', 'Drake'], ["God's Plan", 'Drake'], ['One Dance', 'Drake feat. Wizkid & Kyla'], ['Passionfruit', 'Drake'], ['Hotline Bling', 'Drake'], ['HUMBLE.', 'Kendrick Lamar'], ['DNA.', 'Kendrick Lamar'], ['All The Stars', 'Kendrick Lamar & SZA'], ['Sunflower', 'Post Malone & Swae Lee'], ['Circles', 'Post Malone'], ['Congratulations', 'Post Malone feat. Quavo'], ['Rockstar', 'Post Malone feat. 21 Savage'], ['Heat Waves', 'Glass Animals'], ['Sweater Weather', 'The Neighbourhood'], ['505', 'Arctic Monkeys'], ['Do I Wanna Know?', 'Arctic Monkeys'], ['The Less I Know The Better', 'Tame Impala'], ['Let It Happen', 'Tame Impala'], ['Borderline', 'Tame Impala'], ['Electric Feel', 'MGMT'], ['Kids', 'MGMT'], ['Sweet Disposition', 'The Temper Trap'], ['Dog Days Are Over', 'Florence + The Machine'], ['Ribs', 'Lorde'], ['Royals', 'Lorde'], ['Green Light', 'Lorde'], ['Space Song', 'Beach House'], ['Myth', 'Beach House'], ['Apocalypse', 'Cigarettes After Sex'], ['K.', 'Cigarettes After Sex'], ['Fade Into You', 'Mazzy Star'], ['The Night We Met', 'Lord Huron'], ['Mystery of Love', 'Sufjan Stevens'], ['Fourth of July', 'Sufjan Stevens'], ['Cherry Wine', 'Hozier'], ['Take Me To Church', 'Hozier'], ['Work Song', 'Hozier'], ["Lover, You Should've Come Over", 'Jeff Buckley'], ['Vienna', 'Billy Joel'], ['Dreams', 'Fleetwood Mac'], ['Everywhere', 'Fleetwood Mac'], ['Home', 'Edward Sharpe & The Magnetic Zeros'], ['Ophelia', 'The Lumineers'], ['Ho Hey', 'The Lumineers'], ['Rivers and Roads', 'The Head and the Heart'], ['Holocene', 'Bon Iver'], ['Skinny Love', 'Bon Iver'], ['Midnight City', 'M83'], ['Oblivion', 'Grimes'], ['Genesis', 'Grimes'], ['After Dark', 'Mr.Kitty'], ['Resonance', 'Home'], ['Nightcall', 'Kavinsky'], ['Digital Love', 'Daft Punk'], ['Instant Crush', 'Daft Punk feat. Julian Casablancas'], ['Beauty and a Beat', 'Justin Bieber feat. Nicki Minaj'], ['Peaches', 'Justin Bieber feat. Daniel Caesar & Giveon'], ['Sorry', 'Justin Bieber'], ['Stay', 'The Kid LAROI & Justin Bieber'], ['drivers license', 'Olivia Rodrigo'], ['good 4 u', 'Olivia Rodrigo'], ['vampire', 'Olivia Rodrigo'], ['deja vu', 'Olivia Rodrigo'], ['Flowers', 'Miley Cyrus'], ['Used To Be Young', 'Miley Cyrus'], ['Unholy', 'Sam Smith & Kim Petras'], ['Shape of You', 'Ed Sheeran'], ['Perfect', 'Ed Sheeran'], ['Thinking Out Loud', 'Ed Sheeran'], ['Someone You Loved', 'Lewis Capaldi'], ['Someone Like You', 'Adele'], ['Rolling in the Deep', 'Adele'], ['Easy On Me', 'Adele'], ['Shallow', 'Lady Gaga & Bradley Cooper']
];

const colors = ['rose', 'indigo', 'amber', 'emerald', 'blue', 'violet', 'pink', 'lime', 'orange', 'stone'];
const sources = ['Spotify', 'YouTube', 'Apple Music', 'SoundCloud', 'Bandcamp'];
const friends = ['Maya', 'Leo', 'Audrey', 'Sam', 'Nina', 'Jay', 'Chris', 'Emma', 'Ari', 'Talia', 'Noah', 'Sofia'];
const tags = ['pop', 'late night', 'study', 'road trip', 'dreamy', 'dark academia', 'indie', 'r&b', 'cyber', 'cottagecore'];

const initialSongs = mockPopularSongs.map(([title, artist], index) => ({
  id: index + 1,
  title,
  artist,
  source: sources[index % sources.length],
  votes: (index * 3) % 12,
  tag: tags[index % tags.length],
  addedBy: friends[index % friends.length],
  status: (index * 3) % 12 >= 8 ? 'approved' : 'voting',
  color: colors[index % colors.length],
}));

const friendActivity = ['Maya', 'Leo', 'Audrey', 'Sam', 'Nina', 'Jay', 'Chris', 'Emma', 'Ari', 'Talia', 'Noah', 'Sofia', 'Ben', 'Lina', 'Kai', 'Grace'].map((name, i) => ({
  name,
  active: i < 12,
  status: i < 5 ? ['adding songs', 'voting', 'editing queue', 'listening', 'browsing discover'][i] : i < 12 ? 'online' : 'offline',
}));

const genreSuggestions = {
  pop: ['Beauty and a Beat', 'Cruel Summer', 'Levitating', 'Good 4 U', 'As It Was', 'Teenage Dream', 'Style', 'Into You', 'Green Light', 'Blinding Lights', 'Espresso', 'Dance The Night'],
  'r&b': ['Pink + White', 'Japanese Denim', 'Best Part', 'Snooze', 'Super Rich Kids', 'Get You', 'Good Days', 'Telepatía', 'Redbone', 'Come Through', 'Lost', 'BMO'],
  indie: ['Sweet Disposition', 'New Slang', 'Dog Days Are Over', 'Electric Feel', 'First Day of My Life', 'Ribs', 'Tongue Tied', '1901', 'Lisztomania', 'The Less I Know The Better', 'Somebody Else', 'Cigarette Daydreams'],
  'dream pop': ['Space Song', 'Myth', 'Cherry-coloured Funk', 'Apocalypse', 'PPP', 'Levitation', 'Heaven or Las Vegas', "Nothing's Gonna Hurt You Baby", 'K.', 'Lazuli', 'Silver Soul', 'Fade Into You'],
  'dark academia': ['Cherry Wine', "Lover, You Should've Come Over", 'Fourth of July', 'Roslyn', 'The Night We Met', 'Mystery of Love', 'Nocturne Op. 9 No. 2', 'Vienna', 'Achilles Come Down', 'Work Song', 'To Build a Home', 'Classical Gas'],
  cyber: ['Midnight City', 'Genesis', 'Oblivion', 'After Dark', 'Resonance', 'Nightcall', 'Crystalline', 'Digital Love', 'Instant Crush', 'Crimewave', 'Destroy Everything You Touch', 'Shelter'],
  cottagecore: ['Bloom', 'Home', 'Flightless Bird, American Mouth', 'Ophelia', 'Rivers and Roads', 'Holocene', 'Angela', 'Sea of Love', 'Like Real People Do', 'The Stable Song', 'Ends of the Earth', 'Flowers in Your Hair'],
};

function detectSource(url) {
  const lower = String(url || '').toLowerCase();
  if (lower.includes('youtube') || lower.includes('youtu.be')) return 'YouTube';
  if (lower.includes('spotify')) return 'Spotify';
  if (lower.includes('apple')) return 'Apple Music';
  if (lower.includes('soundcloud')) return 'SoundCloud';
  if (lower.includes('bandcamp')) return 'Bandcamp';
  return 'Any Link';
}

function metadataFromUrl(url) {
  if (!url.trim()) return null;
  const source = detectSource(url);
  return { title: `${source} song preview`, artist: 'detected from pasted link', source, color: source === 'Spotify' ? 'emerald' : source === 'YouTube' ? 'rose' : 'amber' };
}

function AnimatedStar() {
  return <span className="lux-star" aria-hidden="true">✦</span>;
}

function App() {
  const [songs, setSongs] = useState(initialSongs);
  const [playlistName, setPlaylistName] = useState('good vibes');
  const [selectedTemplate, setSelectedTemplate] = useState('late-night');
  const [pageTab, setPageTab] = useState('current');
  const [activeTab, setActiveTab] = useState('add');
  const [needsVote, setNeedsVote] = useState(true);
  const [anonymousAdds, setAnonymousAdds] = useState(false);
  const [simpleQueue, setSimpleQueue] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('pop');
  const [songTitle, setSongTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [link, setLink] = useState('');
  const [draggedId, setDraggedId] = useState(null);
  const [showFriends, setShowFriends] = useState(false);
  const [history, setHistory] = useState([
    { id: 'h1', name: 'good vibes', occasion: 'road-trip', favorite: true, songs: initialSongs.slice(0, 42), updatedAt: 'today' },
    { id: 'h2', name: 'late night library', occasion: 'late-night', favorite: false, songs: initialSongs.slice(70, 98), updatedAt: 'yesterday' },
    { id: 'h3', name: 'dinner with friends', occasion: 'dinner-party', favorite: true, songs: initialSongs.slice(10, 45), updatedAt: 'last week' },
  ]);

  const theme = templates.find(t => t.id === selectedTemplate) || templates[1];
  const preview = useMemo(() => metadataFromUrl(link), [link]);
  const activeFriendCount = friendActivity.filter(f => f.active).length;
  const autocomplete = useMemo(() => {
    const q = songTitle.toLowerCase().trim();
    if (q.length < 3) return [];
    return initialSongs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)).slice(0, 6);
  }, [songTitle]);
  const sortedHistory = [...history].sort((a, b) => Number(b.favorite) - Number(a.favorite));

  function addSong(e) {
    e.preventDefault();
    if (!songTitle.trim() && !link.trim()) return;
    const source = detectSource(link);
    const next = {
      id: Date.now(),
      title: songTitle || preview?.title || 'Untitled song',
      artist: artistName || preview?.artist || 'unknown artist',
      source,
      votes: needsVote ? 1 : 0,
      tag: selectedGenre,
      addedBy: anonymousAdds ? 'anonymous' : 'You',
      status: needsVote ? 'voting' : 'added',
      color: preview?.color || 'stone',
    };
    setSongs([next, ...songs]);
    setSongTitle('');
    setArtistName('');
    setLink('');
  }

  function addDiscoveredSong(title) {
    const match = initialSongs.find(s => s.title === title);
    setSongs([{ id: Date.now() + Math.random(), title, artist: match?.artist || 'suggested artist', source: 'Spotify', votes: needsVote ? 1 : 0, tag: selectedGenre, addedBy: anonymousAdds ? 'anonymous' : 'You', status: needsVote ? 'voting' : 'added', color: 'emerald' }, ...songs]);
  }

  function voteSong(id) {
    setSongs(prev => prev.map(s => s.id === id ? { ...s, votes: s.votes + 1, status: s.votes + 1 >= 8 ? 'approved' : s.status } : s));
  }

  function removeSong(id) {
    setSongs(prev => prev.filter(s => s.id !== id));
  }

  function moveSong(fromIndex, toIndex) {
    if (toIndex < 0 || toIndex >= songs.length || fromIndex === toIndex) return;
    setSongs(prev => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }

  function handleDrop(targetId) {
    if (draggedId == null || draggedId === targetId) return;
    moveSong(songs.findIndex(s => s.id === draggedId), songs.findIndex(s => s.id === targetId));
    setDraggedId(null);
  }

  function savePlaylist() {
    setHistory([{ id: `h-${Date.now()}`, name: playlistName || 'untitled playlist', occasion: selectedTemplate, favorite: false, songs, updatedAt: 'just now' }, ...history]);
    setPageTab('history');
  }

  function loadPlaylist(pl) {
    setPlaylistName(pl.name);
    setSongs(pl.songs);
    setSelectedTemplate(pl.occasion);
    setPageTab('current');
  }

  return (
    <div className="app" style={{ backgroundColor: theme.bg, color: theme.text }}>
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <main>
        <h1 className="site-title"><span>playlist together: anytime, anywhere</span><span className="shine">playlist together: anytime, anywhere</span></h1>

        <section className="top-row">
          <div className="pill nav-pill"><button className={pageTab === 'current' ? 'active' : ''} onClick={() => setPageTab('current')}>playlist collab hub</button><button className={pageTab === 'history' ? 'active' : ''} onClick={() => setPageTab('history')}>history</button></div>
          <div className="pill tag-pill"><AnimatedStar /><em>paste songs from anywhere</em></div>
          <div className="right-tools">
            <div className="small-card" style={{ backgroundColor: theme.card }}>{theme.icon} {theme.title} · {songs.length} songs</div>
            <div className="friends-wrap"><button className="pill friend-button" onClick={() => setShowFriends(!showFriends)}>👥 {activeFriendCount} friends active</button>{showFriends && <div className="friend-panel"><b>friends online</b><small>{activeFriendCount} active out of {friendActivity.length}</small>{friendActivity.map(f => <div key={f.name} className="friend-line"><span><i className={f.active ? 'online' : ''} />{f.name}</span><small>{f.status}</small></div>)}</div>}</div>
          </div>
        </section>

        {pageTab === 'current' ? <>
          <section className="occasion-grid">
            <div><b>occasion</b><div className="template-row">{templates.map(t => <button key={t.id} onClick={() => setSelectedTemplate(t.id)} className={selectedTemplate === t.id ? 'selected' : ''}>{t.icon} {t.title}</button>)}</div></div>
            <label className="name-box">playlist name<input value={playlistName} onChange={e => setPlaylistName(e.target.value)} /></label>
          </section>

          <section className="card primary" style={{ backgroundColor: theme.card }}>
            <div className="panel-head"><div><div className="tab-switch"><button className={activeTab === 'add' ? 'active' : ''} onClick={() => setActiveTab('add')}>add a song link</button><button className={activeTab === 'discover' ? 'active' : ''} onClick={() => setActiveTab('discover')}>discover</button></div><h2>{activeTab === 'add' ? 'add a song' : 'discover songs'} <span>{playlistName}</span></h2></div><div className="toggles"><Toggle label="require votes" value={needsVote} setValue={setNeedsVote} /><Toggle label="anonymous adds" value={anonymousAdds} setValue={setAnonymousAdds} /></div></div>
            {activeTab === 'add' ? <form onSubmit={addSong} className="add-form"><label>song title<input value={songTitle} onChange={e => setSongTitle(e.target.value)} placeholder="ex. Beauty and a Beat" />{autocomplete.length > 0 && <div className="suggestions">{autocomplete.map(s => <button type="button" key={s.id} onClick={() => { setSongTitle(s.title); setArtistName(s.artist); }}>{s.title} · {s.artist}</button>)}</div>}</label><label>artist name<input value={artistName} onChange={e => setArtistName(e.target.value)} /></label><label>song link<input value={link} onChange={e => setLink(e.target.value)} placeholder="paste a music link" /></label><button className="main-btn">{needsVote ? 'send to vote' : 'add to queue'}</button>{preview && <div className="preview"><div className={`album ${preview.color}`}>♪</div><div><b>{preview.title}</b><small>{preview.artist}</small></div><button type="button" onClick={() => { setSongTitle(preview.title); setArtistName(preview.artist); }}>autofill</button></div>}</form> : <div><div className="genre-row">{Object.keys(genreSuggestions).map(g => <button key={g} onClick={() => setSelectedGenre(g)} className={selectedGenre === g ? 'selected' : ''}>{g}</button>)}</div><div className="song-shelf">{genreSuggestions[selectedGenre].map((title, i) => <button key={title} onClick={() => addDiscoveredSong(title)}><div className="cover">♪</div><b>{title}</b><small>#{i + 1} suggestion</small></button>)}</div></div>}
          </section>

          <Queue songs={songs} simpleQueue={simpleQueue} setSimpleQueue={setSimpleQueue} voteSong={voteSong} removeSong={removeSong} moveSong={moveSong} draggedId={draggedId} setDraggedId={setDraggedId} handleDrop={handleDrop} needsVote={needsVote} anonymousAdds={anonymousAdds} savePlaylist={savePlaylist} theme={theme} />
        </> : <History history={sortedHistory} setHistory={setHistory} loadPlaylist={loadPlaylist} templates={templates} setPageTab={setPageTab} theme={theme} />}
      </main>
    </div>
  );
}

function Toggle({ label, value, setValue }) {
  return <button className="toggle" onClick={() => setValue(!value)}><span className={value ? 'on' : ''}><i /></span>{label}</button>;
}

function Queue({ songs, simpleQueue, setSimpleQueue, voteSong, removeSong, moveSong, draggedId, setDraggedId, handleDrop, needsVote, anonymousAdds, savePlaylist, theme }) {
  return <section className="card" style={{ backgroundColor: theme.card }}><div className="queue-head"><div><h2>group queue</h2><p>{simpleQueue ? 'thin text-only playlist view for fast scanning' : 'visual queue with compact song bubbles'}</p></div><div className="queue-tools"><button className="main-btn" onClick={savePlaylist}>save playlist</button><div className="tab-switch"><button className={!simpleQueue ? 'active' : ''} onClick={() => setSimpleQueue(false)}>visual</button><button className={simpleQueue ? 'active' : ''} onClick={() => setSimpleQueue(true)}>text only</button></div><span className="pill">{songs.length} songs</span></div></div>{simpleQueue ? <div className="table-queue"><div className="row header"><span>#</span><span>song</span><span>artist</span><span>added by</span><span>status</span><span>edit</span></div>{songs.map((s, i) => <QueueRow key={s.id} song={s} i={i} songs={songs} voteSong={voteSong} removeSong={removeSong} moveSong={moveSong} draggedId={draggedId} setDraggedId={setDraggedId} handleDrop={handleDrop} needsVote={needsVote} anonymousAdds={anonymousAdds} simple />)}</div> : <div className="visual-queue">{songs.map((s, i) => <QueueRow key={s.id} song={s} i={i} songs={songs} voteSong={voteSong} removeSong={removeSong} moveSong={moveSong} draggedId={draggedId} setDraggedId={setDraggedId} handleDrop={handleDrop} needsVote={needsVote} anonymousAdds={anonymousAdds} />)}</div>}</section>;
}

function QueueRow({ song, i, songs, voteSong, removeSong, moveSong, draggedId, setDraggedId, handleDrop, needsVote, anonymousAdds, simple }) {
  const controls = <div className="edit-controls"><button disabled={i === 0} onClick={() => moveSong(i, i - 1)}>↑</button><button disabled={i === songs.length - 1} onClick={() => moveSong(i, i + 1)}>↓</button><button onClick={() => removeSong(song.id)}>🗑</button></div>;
  const dragProps = { draggable: true, onDragStart: () => setDraggedId(song.id), onDragOver: e => e.preventDefault(), onDrop: () => handleDrop(song.id), onDragEnd: () => setDraggedId(null) };
  if (simple) return <div {...dragProps} className={`row ${draggedId === song.id ? 'dragging' : ''}`}><span>⋮⋮ {i + 1}</span><b>{song.title}</b><span>{song.artist}</span><span>{anonymousAdds ? 'anonymous' : song.addedBy}</span><button onClick={() => voteSong(song.id)}>{needsVote ? song.votes : song.status}</button>{controls}</div>;
  return <div {...dragProps} className={`song-card ${draggedId === song.id ? 'dragging' : ''}`}><span className="order">⋮⋮ {i + 1}</span><div className={`album ${song.color}`}>♪</div><div className="song-info"><small>{song.source} · {song.status}</small><b>{song.title}</b><span>{song.artist} · added by {anonymousAdds ? 'anonymous' : song.addedBy}</span></div>{needsVote && <button onClick={() => voteSong(song.id)}>{song.votes} votes</button>}{controls}</div>;
}

function History({ history, setHistory, loadPlaylist, templates, setPageTab, theme }) {
  return <section className="card" style={{ backgroundColor: theme.card }}><div className="queue-head"><div><h2>playlist history</h2><p>favorite, reopen, or delete past playlist snapshots</p></div><button className="main-btn" onClick={() => setPageTab('current')}>back to current playlist</button></div><div className="history-grid">{history.map(pl => { const t = templates.find(x => x.id === pl.occasion) || templates[0]; return <div className="history-card" key={pl.id}><div className="history-art" style={{ background: t.bg }}><b>{pl.name}</b><small>{t.title} · {pl.songs.length} songs · {pl.updatedAt}</small></div><div className="history-actions"><button className="main-btn" onClick={() => loadPlaylist(pl)}>open</button><button onClick={() => setHistory(prev => prev.map(x => x.id === pl.id ? { ...x, favorite: !x.favorite } : x))}>{pl.favorite ? '♥' : '♡'}</button><button onClick={() => setHistory(prev => prev.filter(x => x.id !== pl.id))}>🗑</button></div></div>; })}</div></section>;
}

createRoot(document.getElementById('root')).render(<App />);
