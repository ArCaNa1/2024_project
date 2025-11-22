import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';


function Home() {
  const [name, setName] = useState('');
  const [useridx, setUserId] = useState(null);
  const [musicList, setMusicList] = useState([]);
  const [searchValue, setSearchValue] = useState(''); // 검색어 상태 추가
  const navigate = useNavigate();
  const { resetPlayer } = useContext(PlayerContext);

  axios.defaults.withCredentials = true;

  // 사용자 세션 가져오기
  useEffect(() => {
    axios.get('http://localhost:8081')
      .then(res => {
        if (res.data.valid) {
          setName(res.data.username);
          console.log(res.data.useridx)
          setUserId(res.data.useridx);
        } else {
          setName('');
          setUserId('');
        }
      })
      .catch(err => console.log(err));
  }, []);

  // musiclist 데이터 가져오기
  useEffect(() => {
    axios.get('http://localhost:8081/musiclist')
      .then(res => {
        setMusicList(res.data);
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

  const getCho = (str) => {
    const cho = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
    const index = Math.floor((str.charCodeAt() - 44032) / 588);
    return cho[index];
};

const searchChk = (str, searchVal) => {
    const strArr = str.split('');
    const searchArr = searchVal.split('');
    let okCount = 0;
    const cho = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

    for (let k in strArr) {
        // 현재 문자와 자음 체크
        const currentChar = strArr[k];
        const currentCho = cho.includes(searchArr[okCount]) ? getCho(currentChar) : currentChar;

        if (currentCho === searchArr[okCount]) {
            okCount++;
        } else {
            okCount = 0; // 중간에 불일치하면 초기화
        }

        // 검색어 길이와 일치하면 true
        if (okCount === searchArr.length) {
            return true;
        }
    }
    return false;
};

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value);
  };

const filteredMusicList = musicList.filter(music => {
  const lowerCaseSearchValue = searchValue.toLowerCase();

  const isMatchName = searchChk(music.name.toLowerCase(), lowerCaseSearchValue);
  const isMatchArtist = searchChk(music.artist.toLowerCase(), lowerCaseSearchValue);

  return (isMatchName || isMatchArtist) && music.status === 0;
});

const addToPlaylist = (musicIdx) => {
  if (!useridx) {
    alert('로그인 후 이용해주세요.');
    return;
  }

  axios.post('http://localhost:8081/api/playlist/add', {
    useridx,
    userName: name,
    musicIdx,
  })
  .then((res) => {
    if (res.data.success) {
      alert('플레이리스트에 추가되었습니다.');
    } else {
      alert('이미 추가된 음악입니다.');
    }
  })
  .catch((err) => console.error(err));
};


  return (
    <div>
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
                    <input
                      type="text"
                      className="form-control"
                      placeholder="앨범검색"
                      value={searchValue}
                      onChange={handleSearchInputChange} // 검색 필드 입력 시 상태 업데이트
                      style={{height:'47px' }}
                    />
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
                <h2>ALL</h2>
              </div>
            </div>
            <hr />
            <div className="row">
              <div className="contents col-md-12">
                {/* 필터링된 음악 리스트 렌더링 */}
                {filteredMusicList.map(music => (
                  <div className="col-md-2 col-sm-2 col-xs-2 product-grid" key={music.idx}>
                    <div className="product-items">
                      <div className="project-eff">
                        <img className="img-responsive" src={`http://localhost:8081/musicuploads/${music.imgsrc}`} alt={music.name} />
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
                        <span>
                        {name !== '' && (
                        <button className="btn btn-primary btn-xs" onClick={() => addToPlaylist(music.idx)}>
                          음악넣기
                        </button>
                      )}
                      </span>
                        <span className="shopbtn">
                          <Link to={`/musicdetail/${music.idx}`} className="btn btn-default btn-xs">
                            <i className="fa fa-shopping-cart"></i> 음악듣기
                          </Link>
                        </span>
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

export default Home;
