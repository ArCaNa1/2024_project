import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPlay, faPause } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

function Myplaylist() {
  const [name, setName] = useState('');
  const [useridx, setUserId] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const {
    playMusic,
    toggleShuffle,
    isShuffle,
    resetPlayer,
    handlePlayPause,
    isPlaying,
    currentMusic,
    currentIndex,
    setCurrentPlaylist, // PlayerProvider에서 제공되는 함수
  } = useContext(PlayerContext);

  const navigate = useNavigate();

  // 사용자 정보 가져오기
  useEffect(() => {
    axios
      .get('http://localhost:8081')
      .then((res) => {
        if (res.data.valid) {
          setName(res.data.username);
          setUserId(res.data.useridx);
        } else {
          setName('');
          navigate('/'); // 로그인하지 않은 경우 홈으로 리다이렉트
        }
      })
      .catch((err) => console.log(err));
  }, []);

  // 플레이리스트 가져오기
  const fetchPlaylist = () => {
    if (useridx) {
      axios
        .get('http://localhost:8081/api/playlist', { params: { useridx } })
        .then((res) => {
          console.log(1);
          setPlaylist(res.data.playlist);
          setCurrentPlaylist(res.data.playlist); // PlayerProvider와 동기화
        })
        .catch((err) => console.log(err));
    }
  };

  useEffect(() => {
    fetchPlaylist();
  }, [useridx]);

  // 음악 재생
  const handleMusicPlay = (music, index) => {
    if (currentMusic?.idx === music.idx) {
      handlePlayPause();
    } else {
      playMusic(music, playlist, index);
    }
  };

  // 음악 삭제
  const handleMusicDelete = (musicIdx) => {
    axios
      .delete('http://localhost:8081/api/playlist/remove', {
        data: { useridx, musicIdx },
      })
      .then((res) => {
        if (res.data.success) {
          // 플레이리스트에서 삭제
          const updatedPlaylist = playlist.filter((music) => music.idx !== musicIdx);
          setPlaylist(updatedPlaylist);

          alert('음악이 플레이리스트에서 삭제되었습니다.');

          // 현재 재생 곡이 삭제된 곡이라면
          if (currentMusic?.idx === musicIdx) {
            if (updatedPlaylist.length > 0) {
              const nextIndex = Math.min(currentIndex, updatedPlaylist.length - 1);
              playMusic(updatedPlaylist[nextIndex], updatedPlaylist, nextIndex);
            } else {
              resetPlayer(); // 플레이리스트 비었을 경우 재생 중단
            }
          }
        } else {
          alert('삭제 실패: ' + res.data.message);
        }
      })
      .catch((err) => {
        console.error(err);
        alert('삭제 중 오류가 발생했습니다.');
      });
  };

  // 로그아웃
  const handleDelete = () => {
    axios.get('http://localhost:8081/logout')
      .then(res => {
        resetPlayer();
        alert('로그아웃 되었습니다.');
        navigate('/');
        window.location.reload(true);
      })
      .catch(err => console.log(err));
  };

  return (
    <div id="wrapper">
      <nav className="navbar navbar-default navbar-cls-top" role="navigation" style={{ marginBottom: 0 }}>
        <div className="navbar-header pull-left">
          <Link to="/" className="navbar-brand">MUSIC & START</Link>
        </div>
        <div className="panel-body pull-right">
          {!name ? (
            <>
              <button className="btn btn-primary btn-lg btn-pre">
                <Link to="/Signup">회원가입</Link>
              </button>
              <button className="btn btn-primary btn-lg btn-pre">
                <Link to="/Login">로그인</Link>
              </button>
            </>
          ) : (
            <>
              <h1 className="intro-name">Welcome {name}</h1>
              <button className="btn btn-danger" onClick={handleDelete}>Logout</button>
            </>
          )}
        </div>
      </nav>

      <nav className="navbar-default navbar-side" role="navigation">
        <div className="sidebar-collapse">
          <ul className="nav" id="main-menu">
            <li className="text-center">
              <div className="search">
                <div className="form-group input-group">
                  <input type="text" className="form-control" placeholder="글검색" />
                  <span className="input-group-btn">
                    <button className="btn btn-default" type="button">
                      <FontAwesomeIcon icon={faSearch} size="2x" />
                    </button>
                  </span>
                </div>
              </div>
            </li>
            <li><Link to="/"><span>ALL</span></Link></li>
            {name !== '' && name !== 'admin' && (
              <>
                <li><Link to="/Approval_list"><span>음악등록신청</span></Link></li>
                <li><Link to="/Approval_inquiry"><span>음악신청확인</span></Link></li>
              </>
            )}
            {name === 'admin' && (
              <>
                <li><Link to="/AdminUpload"><span>음악등록</span></Link></li>
                <li><Link to="/Approval_check"><span>음악등록승인</span></Link></li>
              </>
            )}
            <li><Link to="/Community"><span>커뮤니티</span></Link></li>
            {name !== '' && <li><Link to="/Myplaylist"><span>나만의 플레이리스트</span></Link></li>}
          </ul>
        </div>
      </nav>

      <div id="page-wrapper">
        <div id="page-inner">
          <div className="row">
            <div className="col-md-12">
              <h2>{name}'s Playlist</h2>
              <button onClick={toggleShuffle}>
                {isShuffle ? 'Shuffle Off' : 'Shuffle On'}
              </button>
              <div>
                {playlist.map((music, index) => (
                  <div className="col-md-2 col-sm-2 col-xs-2 product-grid" key={music.idx}>
                    <div className="product-items">
                      <div className="project-eff">
                        <img
                          className="img-responsive"
                          src={`http://localhost:8081/musicuploads/${music.imgsrc}`}
                          alt={music.name}
                        />
                      </div>
                      <div className="produ-cost">
                        <h5>{music.name}</h5>
                        <span>
                          <i className="fa fa-microphone"> 아티스트</i>
                          <p>{music.artist}</p>
                        </span>
                        <span>
                          <i className="fa fa-calendar"> 업로드 날짜</i>
                          <p>{new Date(music.dates).toLocaleDateString()}</p>
                        </span>
                        <button onClick={() => handleMusicPlay(music, index)}>
                          {currentMusic?.idx === music.idx && isPlaying ? (
                            <FontAwesomeIcon icon={faPause} size="1x" />
                          ) : (
                            <FontAwesomeIcon icon={faPlay} size="1x" />
                          )}
                        </button>
                        <button
                          style={{ marginLeft: '20px' }}
                          onClick={() => handleMusicDelete(music.idx)}
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Myplaylist;
