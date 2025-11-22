import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

function Community() {
  const [name, setName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const postsPerPage = 10;
  const { resetPlayer } = useContext(PlayerContext);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:8081');
        setName(res.data.valid ? res.data.username : '');
      } catch (err) {
        console.log(err);
      }
    };

    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:8081/community?page=1&limit=100');
        setPosts(response.data.posts);
        setFilteredPosts(response.data.posts); // 초기값 설정
        setTotalPosts(response.data.totalPosts); // 전체 게시물 수 설정
        setTotalPage(Math.ceil(response.data.totalPosts / postsPerPage)); // 전체 페이지 수 설정
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchUser();
    fetchPosts();
  }, []);

  useEffect(() => {
    setFilteredPosts(posts);
    setTotalPage(Math.ceil(posts.length / postsPerPage));
  }, [posts]); // posts가 업데이트될 때마다 실행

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

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', options).replace(/\./g, '-');
  };

  const displayPosts = filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPage) {
      setCurrentPage(page);
    }
  };

  const getDisplayedPages = () => {
    const displayedPages = [];
    const totalPagesToShow = 10;
    const startPage = Math.floor((currentPage - 1) / totalPagesToShow) * totalPagesToShow + 1;
    const endPage = Math.min(startPage + totalPagesToShow - 1, totalPage);
    for (let i = startPage; i <= endPage; i++) {
      displayedPages.push(i);
    }
    return displayedPages;
  };

  // 초성 검색을 위한 함수들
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
      if (cho.includes(searchArr[okCount])) {
        if (getCho(strArr[k]) === searchArr[okCount]) {
          okCount++;
        } else {
          okCount = 0;
        }
      } else {
        if (strArr[k] === searchArr[okCount]) {
          okCount++;
        } else {
          okCount = 0;
        }
      }
      if (okCount === searchArr.length) return true;
    }
    return false;
  };

  // 검색 버튼 클릭 시 검색 처리
  const handleSearch = () => {
    // 검색어가 공백인 경우
    if (searchTerm.trim() === '') {
      setFilteredPosts(posts); // 전체 게시물로 설정

      // 전체 페이지 수 업데이트
      const newTotalPage = Math.ceil(posts.length / postsPerPage);
      setTotalPage(newTotalPage); // 전체 페이지 수 업데이트
      
      // 현재 페이지가 총 페이지 수를 초과하지 않도록 설정
      if (currentPage > newTotalPage) {
        setCurrentPage(newTotalPage);
      }
      return;
    }

    // 필터링 로직
    const filtered = posts.filter(post =>
      searchChk(post.titles, searchTerm) || searchChk(post.names, searchTerm)
    );

    setFilteredPosts(filtered);
    
    const newTotalPage = Math.ceil(filtered.length / postsPerPage);
    setTotalPage(newTotalPage);
    setCurrentPage(1); // 검색 후 첫 페이지로 이동
  };

  return (
    <div>
      <div id="wrapper">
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

        <nav className="navbar-default navbar-side" role="navigation">
          <div className="sidebar-collapse">
          <ul className="nav" id="main-menu">
  {/* 검색창 */}
  <li className="text-center">
    <div className="search">
      <div className="form-group input-group">
        <input
          type="text"
          className="form-control"
          placeholder="글검색"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="input-group-btn">
          <button className="btn btn-default" onClick={handleSearch}>
            <FontAwesomeIcon icon={faSearch} size="2x" />
          </button>
        </span>
      </div>
    </div>
  </li>
  {/* 메뉴 항목들 */}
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
                <h2>커뮤니티</h2>
              </div>
            </div>
            <hr />
            <div className="row">
              <div className="contents col-md-12">
                {/* 게시물 목록 테이블 */}
                <table className='comm_table'>
                  <thead>
                    <tr>
                      <th width="60%">제목</th>
                      <th>등록일</th>
                      <th>작성자</th>
                      <th>조회수</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayPosts.map((post) => (
                      <tr key={post.idx}>
                        <td><Link to={`/posts/${post.idx}`}>{post.titles}</Link></td>
                        <td>{formatDate(post.dates)}</td>
                        <td>{post.names}</td>
                        <td>{post.views || 0}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* 페이징 */}
                <div className='comm_table_line'>
                  <div className='comm_table_line_wrap'>
                    <div className={`comm_table_left ${currentPage === 1 ? 'disabled' : ''}`} onClick={() => handlePageChange(currentPage - 1)}>&lt;</div>
                    {getDisplayedPages().map((page) => (
                      <div key={page} className={`comm_table_num ${currentPage === page ? 'active' : ''}`} onClick={() => handlePageChange(page)}>
                        {page}
                      </div>
                    ))}
                    <div className={`comm_table_right ${currentPage === totalPage ? 'disabled' : ''}`} onClick={() => handlePageChange(currentPage + 1)}>&gt;</div>
                  </div>
                </div>
                {/* 글쓰기 버튼 */}
                {name && (
                  <button className='btn btn-primary comm_write_button'>
                    <Link to="/Community_write">글쓰기</Link>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
