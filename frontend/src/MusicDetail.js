import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPlay, faPause } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider'; // PlayerContext 가져오기

function MusicDetail() {
  const [name, setName] = useState('');
  const { idx } = useParams(); // URL에서 idx 값을 추출
  const [music, setMusic] = useState(null);
  const navigate = useNavigate();
  const { resetPlayer } = useContext(PlayerContext);

  // PlayerContext에서 필요한 상태와 메서드를 가져옵니다.
  const { isPlaying, handlePlayPause, playMusic, currentMusic, played, duration, handleSeekChange } = useContext(PlayerContext);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    // 사용자 정보를 가져오는 API 호출
    axios.get('http://localhost:8081')
      .then(res => {
        if (res.data.valid) {
          setName(res.data.username);
        } else {
          setName('');
        }
      })
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    // 서버에서 해당 음악의 세부 정보를 가져옴
    axios.get(`http://localhost:8081/musicdetail/${idx}`)
      .then(res => {
        setMusic(res.data);
      })
      .catch(err => console.log(err));
  }, [idx]);

  if (!music) {
    return <div>Loading...</div>;
  }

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

  // 현재 페이지의 음악이 재생 중인지 확인
  const isCurrentMusic = currentMusic && currentMusic.idx === music.idx;

  return (
    <div id="wrapper">
      {/* NAVIGATION BAR */}
      <nav className="navbar navbar-default navbar-cls-top" role="navigation" style={{ marginBottom: 0 }}>
        <div className="navbar-header pull-left">
          <Link to="/" className='navbar-brand'>MUSIC & START</Link>
        </div>

        <div className="panel-body pull-right">
          {!name ? (
            <>
              <button className="btn btn-primary btn-lg btn-pre"><Link to="/Signup">회원가입</Link></button>
              <button className="btn btn-primary btn-lg btn-pre"><Link to="/Login">로그인</Link></button>
            </>
          ) : (
            <>
              <h1 className='intro-name'>Welcome {name}</h1>
              <button className='btn btn-danger' onClick={handleDelete}>Logout</button>
            </>
          )}
        </div>
      </nav>

      {/* SIDE NAV */}
      <nav className="navbar-default navbar-side" role="navigation">
        <div className="sidebar-collapse">
          <ul className="nav" id="main-menu">
            <li className="text-center">
              <div className="search">
                <div className="form-group input-group">
                  <input type="text" className="form-control" placeholder="글검색" />
                  <span className="input-group-btn">
                    <button className="btn btn-default" type="button"><FontAwesomeIcon icon={faSearch} size="2x" /></button>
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
            {name !== '' && (
                <li><Link to="/Myplaylist"><span>나만의 플레이리스트</span></Link></li>
              )}
          </ul>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div id="page-wrapper">
        <div id="page-inner">
          <div className="row">
            <div className="col-md-12">
              <h2>{music.name}</h2>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="contents col-md-12">
              <div className="container">
                <div className='music-detail-header'>
                  <div className='music-detail-wrap'>
                    <p><strong>아티스트: </strong> {music.artist}</p>
                    <p><strong>업로드 날짜: </strong> {music.dates.split('T')[0]}</p>  
                  </div>
                </div>
                <img className="img-responsive music-img" src={`http://localhost:8081/musicuploads/${music.imgsrc}`} alt={music.name} />
                <div className='music-var'>
                  {/* Play/Pause 버튼 */}
                  <button onClick={() => {
                    if (isCurrentMusic) {
                      handlePlayPause();
                    } else {
                      playMusic(music);
                    }
                  }}>
                    {isCurrentMusic && isPlaying ? <FontAwesomeIcon icon={faPause} size="2x" /> : <FontAwesomeIcon icon={faPlay} size="2x" />}
                  </button>

                  {/* 현재 재생 중인 음악일 때만 재생 바와 시간 표시 */}
                  {isCurrentMusic && (
                    <>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step="any"
                        value={played}
                        onChange={(e) => handleSeekChange(parseFloat(e.target.value))}
                        style={{ width: '100%', marginTop: '10px' }}
                      />
                      <div>
                        {formatTime(played * duration)} / {formatTime(duration)}
                      </div>
                    </>
                  )}
                </div>
              </div>            
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 초를 분:초 형식으로 변환하는 함수
const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
};

export default MusicDetail;
