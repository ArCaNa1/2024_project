import React, { useEffect, useState, useRef, useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPlay, faPause } from '@fortawesome/free-solid-svg-icons';
import ReactPlayer from 'react-player';
import { PlayerContext } from './PlayerProvider';

function Approval_check() {
  const [name, setName] = useState('');
  const [musicList, setMusicList] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  const { resetPlayer } = useContext(PlayerContext);
  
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

  // 각 음악의 재생 상태를 관리하는 배열
  const [isPlaying, setIsPlaying] = useState([]); // 재생 상태 관리
  const [played, setPlayed] = useState([]); // 재생된 퍼센트
  const [duration, setDuration] = useState([]); // 노래 총 길이
  const playerRefs = useRef([]); // ReactPlayer의 참조

  // 음악 재생/일시정지 핸들러
  const handlePlayPause = (idx) => {
    setIsPlaying(prev => {
      const newPlaying = [...prev];
      newPlaying[idx] = !newPlaying[idx]; // 해당 인덱스의 상태를 토글
      return newPlaying;
    });
  };

  // 재생 바에서 사용자 입력 받기
  const handleSeekChange = (idx, e) => {
    const seekTo = parseFloat(e.target.value);
    setPlayed(prev => {
      const newPlayed = [...prev];
      newPlayed[idx] = seekTo; // 해당 인덱스에 재생 위치 업데이트
      return newPlayed;
    });
    playerRefs.current[idx].seekTo(seekTo); // 재생 위치 이동
  };

  // 재생 시간 업데이트 (매 프레임마다)
  const handleProgress = (idx, state) => {
    setPlayed(prev => {
      const newPlayed = [...prev];
      newPlayed[idx] = state.played; // 해당 인덱스의 재생 상태 업데이트
      return newPlayed;
    });
  };

  // 노래 총 길이 설정
  const handleDuration = (idx, duration) => {
    setDuration(prev => {
      const newDuration = [...prev];
      newDuration[idx] = duration; // 해당 인덱스의 총 길이 업데이트
      return newDuration;
    });
  };

  // 초를 분:초 형식으로 변환하는 함수
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleApproval = async (idx) => {
    try {
      await axios.put(`http://localhost:8081/api/music/${idx}`, { status: 0 });
      alert('승인되었습니다!');
      window.location.reload();
    } catch (error) {
      console.error('승인 요청 중 오류 발생:', error);
      alert('승인 요청에 실패했습니다.');
    }
  };

  const handleRejection = async (idx) => {
    try {
      await axios.put(`http://localhost:8081/api/music/${idx}`, { status: 1 });
      alert('승인이 취소되었습니다!');
      window.location.reload();
    } catch (error) {
      console.error('승인 취소 요청 중 오류 발생:', error);
      alert('승인 취소 요청에 실패했습니다.');
    }
  };

  useEffect(() => {
    axios.get('http://localhost:8081/musiclist')
      .then(res => {
        setMusicList(res.data);
        // 음악의 개수에 맞춰 상태 초기화
        setIsPlaying(new Array(res.data.length).fill(false));
        setPlayed(new Array(res.data.length).fill(0));
        setDuration(new Array(res.data.length).fill(0));
      })
      .catch(err => console.log(err));
  }, []);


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
              { name != '' && name != 'admin' ? <> (<li><Link to="/Approval_list"><span>음악등록신청</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
              { name != '' && name != 'admin' ? <> (<li><Link to="/Approval_inquiry"><span>음악신청확인</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
              { name == 'admin' ? <> (<li><Link to="/AdminUpload"><span>음악등록</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
              { name == 'admin' ? <> (<li><Link to="/Approval_check"><span>음악등록승인</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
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
              <h2>음악등록승인</h2>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="contents col-md-12">
              <table className="table table-striped table-hover table-bordered table-sm text-center w-80 mx-auto" style={{ width: '80%' }}>
                <thead>
                  <tr>
                    <th>제목</th>
                    <th>아티스트</th>
                    <th>음악</th>
                    <th>등록자</th>
                    <th>사진</th>
                    <th>카테고리</th>
                    <th>승인버튼</th>
                  </tr>
                </thead>
                <tbody>
                  {musicList.filter(music => music.users !== 'admin').map((music, index) => (
                    <tr key={music.idx}>
                      <td className="align-middle">{music.name}</td>
                      <td className="align-middle">{music.artist}</td>
                      <td className="align-middle">
                        <div className='music-var' style={{ width: '100%' }}>
                          {/* ReactPlayer로 오디오 재생 */}
                          <ReactPlayer
                            ref={el => playerRefs.current[index] = el} // player에 참조 설정
                            url={music.musicsrc.endsWith('.mp3') 
                              ? `http://localhost:8081/musicsound/${music.musicsrc}` 
                              : music.musicsrc} // URL 설정
                            playing={isPlaying[index]} // 개별 음악 재생 상태
                            onProgress={(state) => handleProgress(index, state)} // 재생 진행 상태 업데이트
                            onDuration={(duration) => handleDuration(index, duration)} // 노래 총 길이 가져오기
                            controls={false} // 컨트롤 표시하지 않음
                            width="0" // 비디오 화면 숨기기
                            height="0" // 비디오 화면 숨기기
                          />
                          {/* Play/Pause 버튼 */}
                          <button onClick={() => handlePlayPause(index)}>
                            {isPlaying[index] ? <FontAwesomeIcon icon={faPause} size="2x" /> : <FontAwesomeIcon icon={faPlay} size="2x" />}
                          </button>
                          {/* 재생 바 (input type='range' 사용) */}
                          <input
                            type="range"
                            min={0}
                            max={1}
                            step="any"
                            value={played[index]}
                            onChange={(e) => handleSeekChange(index, e)}
                            style={{ width: '100%', marginTop: '10px' }}
                          />
                          {/* 현재 시간 / 총 시간 표시 */}
                          <div>
                            {formatTime(played[index] * duration[index])} / {formatTime(duration[index])}
                          </div>
                        </div>
                      </td>
                      <td className="align-middle">{music.users}</td>
                      <td className="align-middle"><img className="img-responsive" src={`http://localhost:8081/musicuploads/${music.imgsrc}`} alt={music.name} style={{ width: '100px', height: '100px' }} /></td>
                      <td className="align-middle">{music.categorys}</td>
                      <td className="align-middle">
                        {music.status === 1 ? (
                          <button onClick={() => handleApproval(music.idx)} className="btn btn-success">승인</button>
                        ) : (
                          <button onClick={() => handleRejection(music.idx)} className="btn btn-danger">승인취소</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Approval_check;
