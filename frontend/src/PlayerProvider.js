import React, { createContext, useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faTimes } from '@fortawesome/free-solid-svg-icons';

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMusic, setCurrentMusic] = useState(null);
  const [currentPlaylist, setCurrentPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isVisible, setIsVisible] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const playerRef = useRef(null);

  const STORAGE_KEY = 'playerState';

  // 초기 로드 시 로컬 스토리지 상태 복구
  useEffect(() => {
    const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (savedState) {
      setCurrentMusic(savedState.currentMusic);
      setCurrentPlaylist(savedState.currentPlaylist || []);
      setCurrentIndex(savedState.currentIndex || 0);
      setIsPlaying(savedState.isPlaying || false);
      setIsShuffle(savedState.isShuffle || false);
      setVolume(savedState.volume !== undefined ? savedState.volume : 0.8);
      setIsVisible(savedState.isVisible !== undefined ? savedState.isVisible : true);
      setPlaybackRate(savedState.playbackRate || 1);
    }
  }, []);

  // 로컬 스토리지 상태 업데이트
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        currentMusic,
        currentPlaylist,
        currentIndex,
        isPlaying,
        isShuffle,
        volume,
        isVisible,
        playbackRate,
      })
    );
  }, [currentMusic, currentPlaylist, currentIndex, isPlaying, isShuffle, volume, isVisible, playbackRate]);

  const playMusic = (music, playlist = [], index = 0) => {
    // 동일 곡 실행 시 상태 초기화 후 재생
    if (currentMusic?.idx === music.idx) {
      setIsPlaying(true); // 재생 상태로 설정
      setIsVisible(true); // UI 표시
      return;
    }
  
    // 새로운 곡 재생
    setCurrentMusic(music);
    setCurrentPlaylist(playlist);
    setCurrentIndex(index);
    setIsPlaying(true);
    setPlayed(0);
    setIsVisible(true); // UI 표시
  };
  


  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleProgress = (state) => {
    setPlayed(state.played);
  };

  const handleDuration = (duration) => {
    setDuration(duration);
  };

  const handleSeekChange = (seekTo) => {
    setPlayed(seekTo);
    playerRef.current.seekTo(seekTo);
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
  };

  const playNext = () => {
    if (currentPlaylist.length === 0) return;

    const nextIndex = isShuffle
      ? Math.floor(Math.random() * currentPlaylist.length)
      : (currentIndex + 1) % currentPlaylist.length;

    setCurrentIndex(nextIndex);
    setCurrentMusic(currentPlaylist[nextIndex]);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    if (currentPlaylist.length === 0) return;

    const prevIndex = isShuffle
      ? Math.floor(Math.random() * currentPlaylist.length)
      : (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;

    setCurrentIndex(prevIndex);
    setCurrentMusic(currentPlaylist[prevIndex]);
    setIsPlaying(true);
  };

  const toggleShuffle = () => {
    setIsShuffle((prev) => !prev);
  };

  const resetPlayer = () => {
    setIsPlaying(false);
    setCurrentMusic(null);
    setPlayed(0);
    setDuration(0);
    setIsVisible(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const closePlayer = () => {
    // UI 닫기와 동시에 음악 정지 및 상태 초기화
    setIsPlaying(false); // 재생 중지
    setCurrentMusic(null); // 현재 곡 초기화
    setPlayed(0); // 진행 상태 초기화
    setDuration(0); // 재생 길이 초기화
    setIsVisible(false); // UI 숨기기
  };
  

  const togglePlaybackRate = (rate) => {
    setPlaybackRate(rate);
};

  return (
    <PlayerContext.Provider
      value={{
        isPlaying,
        currentMusic,
        currentPlaylist,
        playMusic,
        handlePlayPause,
        played,
        duration,
        handleProgress,
        handleDuration,
        handleSeekChange,
        handleVolumeChange,
        volume,
        toggleShuffle,
        isShuffle,
        resetPlayer,
        playNext,
        playPrevious,
        currentIndex,
        setCurrentPlaylist,
        togglePlaybackRate,
        playbackRate,
      }}
    >
      {currentMusic && isVisible && (
        <div className="global-player" style={styles.playerContainer}>
          <div style={styles.header}>
            <button className="close-btn" style={styles.closeButton} onClick={closePlayer}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <p style={styles.songInfo}>
              {currentMusic.name} - {currentMusic.artist}
            </p>
          </div>
          <div className="player-controls" style={styles.controls}>
    <button onClick={handlePlayPause} style={styles.controlButton}>
        {isPlaying ? (
            <FontAwesomeIcon icon={faPause} />
        ) : (
            <FontAwesomeIcon icon={faPlay} />
        )}
    </button>
    {currentPlaylist.length > 0 && (
        <div className="move-controls" style={styles.moveControl}>
            <button onClick={playPrevious} style={styles.controlButton}>Previous</button>
            <button onClick={playNext} style={styles.controlButton}>Next</button>
            <button onClick={toggleShuffle} style={styles.controlButton}>
                {isShuffle ? 'Shuffle Off' : 'Shuffle On'}
            </button>
        </div>
    )}
    <div style={styles.speedControl}>
        {['0.5', '0.8', '1', '1.25', '1.5', '2'].map((rate) => (
            <button
                key={rate}
                onClick={() => togglePlaybackRate(parseFloat(rate))}
                style={{
                    ...styles.controlButton,
                    backgroundColor: playbackRate === parseFloat(rate) ? '#333' : '#666',
                }}
            >
                {rate}x
            </button>
        ))}
    </div>
    <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={played}
        onChange={(e) => handleSeekChange(parseFloat(e.target.value))}
        style={styles.slider}
    />
    <div style={styles.timeInfo}>
        {formatTime(played * duration)} / {formatTime(duration)}
    </div>
    <div style={styles.volumeControl}>
        <label>Volume:</label>
        <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            style={styles.slider}
        />
    </div>
</div>
          <ReactPlayer
            ref={playerRef}
            url={currentMusic.musicsrc}
            playing={isPlaying}
            volume={volume}
            playbackRate={playbackRate}
            onProgress={handleProgress}
            onDuration={handleDuration}
            onEnded={playNext}
            style={{ display: 'none' }}
          />
        </div>
      )}
      {children}
    </PlayerContext.Provider>
  );
};

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
};

const styles = {
  playerContainer: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    width: '260px',
    backgroundColor: '#444',
    color: '#fff',
    padding: '5px',
    zIndex: '1000',
    fontSize: '12px',
    borderTop: '2px solid #333',
  },
  closeButton: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '5px',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: '12px',
  },
  moveControl: {
    position: 'relative',
    left: '5px',
  },
  controlButton: {
    backgroundColor: '#666',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    padding: '3px 8px',
    cursor: 'pointer',
    fontSize: '10px',
    float: 'left',
    marginRight: '5px',
  },
  slider: {
    width: '80px',
    cursor: 'pointer',
  },
  timeInfo: {
    marginLeft: '5px',
  },
  volumeControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  songInfo: {
    fontSize: '12px',
    fontWeight: 'bold',
  },
  speedControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: '5px',
  },
};

export default PlayerProvider;
