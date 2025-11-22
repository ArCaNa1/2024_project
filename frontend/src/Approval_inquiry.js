import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

function Approval_inquiry() {
    const [name, setName] = useState('');
    const [idx, setIdx] = useState('');
    const { searchValue } = false;
    const [inquiry, setInquiry] = useState([]);
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const navigate = useNavigate();
    const { resetPlayer } = useContext(PlayerContext);
  
    axios.defaults.withCredentials = true;
  
    useEffect(() => {
      axios.get('http://localhost:8081')
        .then(res => {
          if (res.data.valid) {
            setIdx(res.data.useridx);
            setName(res.data.username);
          } else {
            setIdx('');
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
    
    useEffect(() => {
      if (idx) {  // idx가 설정된 경우에만 요청이 실행되도록 조건 추가
        axios.get(`http://localhost:8081/ApprovalInquiry/${idx}`)
          .then(res => {
            console.log(res.data);
            setInquiry(res.data);
          })
          .catch(err => console.log(err));
      }
    }, [idx]);
    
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
          {searchValue ? (
            <div className="search">
              <div className="form-group input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="앨범검색"
                  value={searchValue}
                  onChange={handleSearchInputChange}
                />
                <span className="input-group-btn">
                  <button className="btn btn-default" type="button">
                    <FontAwesomeIcon icon={faSearch} size="2x" />
                  </button>
                </span>
              </div>
            </div>
          ) : (
            <div className="placeholder" style={{ height: '35px' }}></div>
          )}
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
            <h2>음악승인확인</h2>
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
                    <th>등록자</th>
                    <th>사진</th>
                    <th>카테고리</th>
                    <th>승인확인</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiry.filter(music => music.users !== 'admin').map((music, index) => (
                    <tr key={music.idx}>
                      <td className="align-middle">{music.name}</td>
                      <td className="align-middle">{music.artist}</td>
                      <td className="align-middle">{music.users}</td>
                      <td className="align-middle"><img className="img-responsive" src={`http://localhost:8081/musicuploads/${music.imgsrc}`} alt={music.name} style={{ width: '100px', height: '100px' }} /></td>
                      <td className="align-middle">{music.categorys}</td>
                      <td className="align-middle">
                        {music.status === 1 ? (
                          <p>승인되지않았습니다.</p>
                        ) : (
                          <p>승인되었습니다.</p>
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

export default Approval_inquiry