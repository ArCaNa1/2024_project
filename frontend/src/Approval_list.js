import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

function Approval_list() {
    const [name, setName] = useState('');
    const { id } = useParams();
    const { searchValue } = false;
    const [post, setPost] = useState(null);
    const { resetPlayer } = useContext(PlayerContext);
    const [formData, setFormData] = useState({
        titles: '',
        contents: '',
        status: '',
        music_list : '',
        upload_imgs2: null,
        upload_music2: null
      });
    const navigate = useNavigate();
  
    axios.defaults.withCredentials = true;
  
    useEffect(() => {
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

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'upload_imgs2' || name === 'upload_music2') {
          // 파일 input의 경우 파일 객체로 상태 업데이트
          setFormData(prevData => ({
            ...prevData,
            [name]: files
          }));
        } else {
          setFormData(prevData => ({
            ...prevData,
            [name]: value
          }));
        }
      };
    
      // 폼 제출 처리
      // 폼 제출 처리
    const handleSubmit = (e) => {
      e.preventDefault();
    
      // FormData 객체를 사용해 파일 데이터 전송 준비
      const data = new FormData();
      data.append('titles', formData.titles);
      data.append('contents', formData.contents);
      data.append('music_list', formData.music_list); // 이 부분 확인
      data.append('name', name);
      data.append('status', 1);
      data.append('dates', new Date().toISOString().slice(0, 10));
    
      // 여러 개의 이미지를 배열로 추가
      if (formData.upload_imgs2) {
        Array.from(formData.upload_imgs2).forEach((file) => {
          data.append('upload_imgs2', file); // 파일 이름을 upload_imgs로 추가
        });
      }
    
      // 음악 파일 추가
      if (formData.upload_music2) {
        data.append('upload_music2', formData.upload_music2[0]);
      }
    
      // 서버에 데이터 전송
      axios.post('http://localhost:8081/admin_upload', data, {
          headers: {
              'Content-Type': 'multipart/form-data'
          }
      })
      .then(res => {
          alert('업로드 성공!');
          navigate('/');  // 업로드 후 다른 페이지로 이동
      })
      .catch(err => {
          console.log(err);
          alert('업로드 실패');
      });
    };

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
            <h2>음악등록신청</h2>
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="contents col-md-12">
            <form className='comm_write' onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="titles">제목</label>
                  <input
                    type='text'
                    name='titles'
                    className='form-control'
                    placeholder='제목을 입력해주세요'
                    value={formData.titles}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="contents">아티스트</label>
                  <input
                    type='text'
                    name='contents'
                    className='form-control'
                    placeholder='내용을 입력해주세요'
                    value={formData.contents}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="music_list">음악 종류</label>
                  <select id="music_list" name="music_list" className='form-control' onChange={handleInputChange}>
                    <option value="">음악을 선택해주세요.</option>
                    <option value="Pop Music">Pop Music</option>
                    <option value="Hip-Hop/Rap">Hip-Hop/Rap</option>
                    <option value="Electronic/Dance">Electronic/Dance</option>
                    <option value="Rock">Rock</option>
                    <option value="R&B/Soul">R&B/Soul</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="upload_imgs2">이미지 업로드</label>
                  <input
                    type='file'
                    name='upload_imgs2'
                    className='form-control'
                    multiple
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="upload_music2">음악 업로드</label>
                  <input
                    type='file'
                    name='upload_music2'
                    className='form-control'
                    onChange={handleInputChange}
                  />
                </div>
                <button type='submit' className='btn btn-primary'>업로드</button>
              </form>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Approval_list