import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/style.css';
import Cookies from 'js-cookie';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerContext } from './PlayerProvider';

function Community_write() {
    const [names, setName] = useState('');
    const [idx, setIdx] = useState('');
    const [values, setValues] = useState({
        titles: '',
        contents: '',
        upload_imgs: [],
        upload_music: ''
    });
    const { resetPlayer } = useContext(PlayerContext);

    const navigate = useNavigate();
    axios.defaults.withCredentials = true;

    useEffect(() => {
        axios.get('http://localhost:8081')
            .then(res => {
                if (res.data.valid) {
                    setName(res.data.username);
                    setIdx(res.data.useridx);
                } else {
                    setName('');
                    setIdx('');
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

    const handleInput = (event) => {
        const { name, type, value, files } = event.target;

        if (type === 'file') {
            if (name === 'upload_imgs') {
                // 여러 이미지 파일을 선택할 수 있도록 설정
                setValues({
                    ...values,
                    [name]: Array.from(files)  // 모든 파일 객체를 배열로 업데이트
                });
            } else {
                setValues({
                    ...values,
                    [name]: files[0]  // 음악 파일의 경우 첫 번째 파일 객체로 업데이트
                });
            }
        } else {
            setValues({
                ...values,
                [name]: value
            });
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        // FormData 생성
        const formData = new FormData();
        formData.append('titles', values.titles);
        formData.append('contents', values.contents);
        formData.append('names', names);
        formData.append('idx', idx);
        formData.append('dates', new Date().toISOString().slice(0, 10)); // 오늘 날짜 추가
        formData.append('views', 0); // 기본 조회수 0
        formData.append('likes', 0); // 기본 좋아요 수 0

        // 이미지 파일 추가
        values.upload_imgs.forEach((img) => {
            formData.append('upload_imgs', img);  // 배열로 저장된 이미지 파일 추가
        });

        // 음악 파일 추가
        if (values.upload_music) {
            formData.append('upload_music', values.upload_music);
        }

        // FormData로 axios 요청 보내기
        axios.post('http://localhost:8081/community_write', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
        .then(res => {
            alert('글이 업로드 되었습니다.');
            console.log(res);
            navigate('/Community');
        })
        .catch(err => {
            alert('모든 정보를 기입해야합니다.');
            console.log(err);
        });
    }

    return (
        <div>
            <div id="wrapper">
                <nav className="navbar navbar-default navbar-cls-top" role="navigation" style={{ marginBottom: 0 }}>
                    <div className="navbar-header pull-left">
                        <Link to="/" className='navbar-brand'>MUSIC & START</Link>
                    </div>

                    <div className="panel-body pull-right">
                        {!names ? (
                            <>
                                <button className="btn btn-primary btn-lg btn-pre"><Link to="/Signup">회원가입</Link></button>
                                <button className="btn btn-primary btn-lg btn-pre"><Link to="/Login">로그인</Link></button>
                            </>
                        ) : (
                            <>
                                <h1 className='intro-name'>Welcome {names}</h1>
                                <button className='btn btn-danger' onClick={handleDelete}>Logout</button>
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
                                            <button className="btn btn-default" type="button"><FontAwesomeIcon icon={faSearch} size="2x" /></button>
                                        </span>
                                    </div>
                                </div>
                            </li>
                            <li><Link to="/"><span>ALL</span></Link></li>
                                { names != '' && names != 'admin' ? <> (<li><Link to="/Approval_list"><span>음악등록신청</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
                                { names != '' && names != 'admin' ? <> (<li><Link to="/Approval_inquiry"><span>음악신청확인</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
                                { names == 'admin' ? <> (<li><Link to="/AdminUpload"><span>음악등록</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
                                { names == 'admin' ? <> (<li><Link to="/Approval_check"><span>음악등록승인</span></Link></li>)</> : (<li style={{ display: "none" }}></li>)  }
                                <li><Link to="/Community"><span>커뮤니티</span></Link></li>
                                {names !== '' && (
                                    <li><Link to="/Myplaylist"><span>나만의 플레이리스트</span></Link></li>
                                )}
                        </ul>
                    </div>
                </nav>

                <div id="page-wrapper">
                    <div id="page-inner">
                        <div className="row">
                            <div className="col-md-12">
                                <h2>글쓰기</h2>
                            </div>
                        </div>
                        <hr />
                        <div className="row">
                            <form className='comm_write' onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="titles">제목</label>
                                    <input
                                        type='text'
                                        name='titles'
                                        className='form-control'
                                        placeholder='제목을 입력해주세요'
                                        value={values.titles}
                                        onChange={handleInput}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contents">내용</label>
                                    <input
                                        type='text'
                                        name='contents'
                                        className='form-control'
                                        placeholder='내용을 입력해주세요'
                                        value={values.contents}
                                        onChange={handleInput}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="upload_imgs">이미지 업로드</label>
                                    <input
                                        type='file'
                                        name='upload_imgs'
                                        className='form-control'
                                        multiple // 여러 개의 파일을 선택할 수 있도록 설정
                                        onChange={handleInput}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="upload_music">음악 업로드</label>
                                    <input
                                        type='file'
                                        name='upload_music'
                                        className='form-control'
                                        onChange={handleInput}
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

export default Community_write;
