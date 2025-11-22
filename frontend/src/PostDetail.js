import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

const PostDetail = () => {
  const [name, setName] = useState('');
  const { id } = useParams();
  const { searchValue } = false;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [showCommentForm, setShowCommentForm] = useState(false); // 댓글 입력 폼 상태 관리
  const [commentText, setCommentText] = useState(''); // 댓글 내용 상태
  const navigate = useNavigate();
  const { resetPlayer } = useContext(PlayerContext);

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

  const Comment = ({ comment, onReplySubmit }) => {
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [replyText, setReplyText] = useState('');
  
    const handleReplySubmit = (e) => {
      e.preventDefault();
      const replyData = {
        parentId: comment.idx, // 부모 댓글의 idx 사용
        text: replyText,
        author: name,
        date: new Date().toLocaleDateString('ko-KR'),
      };
  
      onReplySubmit(replyData);
      setReplyText('');
      setShowReplyForm(false);
    };
  
    const renderDepthLine = (depth) => {
      let line = '';
      for (let i = 0; i < depth; i++) {
        line += 'L'; // "L"자와 하이픈을 반복하여 깊이를 나타냄
      }
      return line !== '' ? line + '--' : '';
    };
  
    return (
      <div className="comm_list" key={`${comment.idx}-${comment.depth}`}>
        <div className="comm_list_wrap">
          <div className="comm_list_left">
            <p>{renderDepthLine(comment.depth)} {comment.content}</p>
          </div>
          <div className="comm_list_right">
            <p>작성자: {comment.names}, 날짜: {comment.dates}</p>
            <button className="btn comm_content_write" onClick={() => setShowReplyForm(!showReplyForm)}>답글쓰기</button>
            {showReplyForm && (
              <form onSubmit={handleReplySubmit}>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="답글을 입력하세요."
                />
                <button className="btn btn-primary comm_list_form_submit" type="submit">답글 남기기</button>
              </form>
            )}
          </div>
        </div>
  
        {/* 답글이 있을 경우 */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="comm_list_replies">
            {comment.replies.map((reply) => (
              <Comment key={`${reply.idx}-${reply.depth}`} comment={reply} onReplySubmit={onReplySubmit} />
            ))}
          </div>
        )}
      </div>
    );
  };
  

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
    const fetchPost = async () => {
      try {
        const response = await axios.get(`http://localhost:8081/posts/${id}`);
        console.log('Post fetched successfully:', response.data);
        setPost(response.data);
  
        const commentsResponse = await axios.get(`http://localhost:8081/posts/${id}/comments`);
        console.log('Comments fetched successfully:', commentsResponse.data); // 데이터 확인
  
        // 댓글 데이터 형식 확인
        commentsResponse.data.forEach(comment => {
          //console.log('Comment:', comment); // 각 댓글 데이터 확인
        });
  
        // 댓글을 부모-자식 구조로 정렬하는 함수
        const organizeComments = (commentsList) => {
          // 우선 부모 댓글을 먼저 뽑아내기 (parentId === 0인 댓글들)
          const rootComments = commentsList.filter(comment => comment.parents === 0);
          // 부모 댓글에 대한 처리
          const buildHierarchy = (comments, parents) => {
            return comments
              .filter(comment => comment.parents === parents) // 현재 부모 댓글의 자식들만 필터링
              .sort((a, b) => a.depth - b.depth || a.idx - b.idx) // depth가 낮은 순, 그 다음 idx로 정렬
              .map(comment => ({
                ...comment,
                replies: buildHierarchy(comments, comment.idx) // 재귀적으로 자식 댓글을 정렬
              }));
          };
  
          return buildHierarchy(commentsList, 0); // rootComments를 기준으로 계층적으로 정렬
        };
  
        // 댓글 정렬 수행
        const sortedComments = organizeComments(commentsResponse.data);
        console.log('Sorted Comments:', sortedComments); // 정렬된 댓글 확인
        setComments(sortedComments);
  
      } catch (error) {
        console.error('Error fetching post or comments:', error.response ? error.response.data : error.message);
      }
    };
  
    fetchPost();
  }, [id]);
  

  const addCommentReply = async (replyData) => {
  try {
    const depth = replyData.parentId ? (replyData.depth || 0) + 1 : 0; // 부모 댓글이 있으면 depth 증가, 없으면 0

    // 서버에 댓글 추가 요청
    const response = await axios.post(`http://localhost:8081/posts/${id}/comments`, {
      content: replyData.text,
      author: replyData.author,
      parentId: replyData.parentId, // 부모 댓글 ID
      depth: depth  // 계산된 depth
    });

    console.log('댓글 추가 성공:', response.data);

    // 서버 응답에서 새로운 댓글 데이터를 받음
    const newComment = {
      idx: response.data.commentId, // 서버에서 반환된 commentId
      names: replyData.author,
      dates: new Date().toLocaleDateString('ko-KR'),
      content: replyData.text,
      parentId: replyData.parentId,
      depth: depth,
      replies: [] // 새로 추가된 댓글은 기본적으로 replies가 빈 배열
    };

    // 댓글 상태 업데이트
    setComments(prevComments => {
      // 댓글이 최상위인지 아니면 답글인지를 구분하여 업데이트
      if (newComment.parentId === null || newComment.parentId === 0) {
        // 최상위 댓글인 경우
        return [...prevComments, newComment];
      } else {
        // 답글인 경우, 부모 댓글을 찾아 해당 댓글의 replies 배열에 새 답글을 추가
        const addReplyToComment = (comments) => {
          return comments.map(comment => {
            if (comment.idx === newComment.parentId) {
              return {
                ...comment,
                replies: [...(comment.replies || []), newComment]  // 부모 댓글에 답글 추가
              };
            } else if (comment.replies && comment.replies.length > 0) {
              return {
                ...comment,
                replies: addReplyToComment(comment.replies) // 재귀적으로 자식 댓글까지 확인
              };
            }
            return comment;
          });
        };
        return addReplyToComment(prevComments);
      }
    });
  } catch (error) {
    console.error('댓글 추가 중 오류 발생:', error.response ? error.response.data : error.message);
  }
};

  

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
  
    const newComment = {
      content: commentText,
      author: name,
      date: new Date().toISOString().split('T')[0], // yyyy-mm-dd 형식
      parentId: null, // 댓글이기 때문에 parentId는 null 또는 0으로 설정
      comm_num: id // 게시물 ID를 comm_num에 넣어줌
    };
  
    try {
      const response = await axios.post(`http://localhost:8081/posts/${id}/comments`, newComment);
      
      // 서버로부터 받은 응답에서 실제 댓글 데이터를 추출
      const createdComment = {
        idx: response.data.commentId || response.data.idx, // 댓글의 고유 ID
        names: name,
        content: commentText,
        dates: new Date().toISOString().split('T')[0],
        comm_num: id, // 게시물 ID
        depth: 0, // 기본 댓글이므로 depth는 0
        parentId: null // 댓글이므로 parentId는 null 또는 0
      };
  
      // comments 배열에 새로 작성된 댓글 추가
      setComments(prevComments => [...prevComments, createdComment]);
      
      // 입력 필드 초기화
      setCommentText('');
      setShowCommentForm(false); // 폼 닫기
    } catch (error) {
      console.error('Error adding comment:', error.response ? error.response.data : error.message);
    }
  };
  

  if (!post) {
    return <div>해당 게시물을 찾을 수 없습니다.</div>;
  }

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
              <h2>{post.titles}</h2>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="contents col-md-12">
              <div className='detail_header'>
                <p>작성자: {post.names}</p>
                <div>
                  <p>등록일: {new Date(post.dates).toLocaleDateString('ko-KR')}</p>
                  <button className="btn btn-default">좋아요</button>
                  <button className="btn btn-default">댓글달기</button>
                </div>
              </div>

              {/* 업로드 이미지 출력 */}
              {post.upload_imgs && (
                <div className="post-images">
                  {post.upload_imgs.split(',').map((img, index) => (
                    <img 
                      key={index} 
                      src={`http://localhost:8081/uploads/${img.trim()}`} 
                      alt={`게시물 이미지 ${index + 1}`} 
                      style={{ maxWidth: '100%', marginBottom: '10px' }} 
                    />
                  ))}
                </div>
              )}

              {/* 업로드 음악 파일 출력 */}
              {post.upload_music && (
                <div className="post-music">
                  <audio controls>
                    <source src={`http://localhost:8081/uploads/${post.upload_music}`} type="audio/mp3" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              )}
              <hr />

              {showCommentForm && (
                <form onSubmit={handleCommentSubmit}>
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="댓글을 입력하세요"
                  />
                  <button type="submit" className="btn btn-primary">댓글 남기기</button>
                </form>
              )}
              <button className='btn btn-secondary' onClick={() => setShowCommentForm(!showCommentForm)}>
                {showCommentForm ? '댓글창 닫기' : '댓글창 열기'}
              </button>
                {/* 댓글 목록 정렬 후 렌더링 */}
                {comments.map((comment) => (
                  <Comment key={`${comment.idx}-${comment.depth}`} comment={comment} onReplySubmit={addCommentReply} />
                ))}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
