const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors({
    origin: ["http://localhost:3000"],
    methods: ["POST", "GET", 'PUT', "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false,
    name: 'login_token',
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'signup'
});

app.get('/', (req, res) => {
    if (req.session.username && req.session.useridx) {
        return res.json({
            valid: true,
            username: req.session.username,
            useridx: req.session.useridx
        });
    } else {
        return res.json({ valid: false });
    }
});

app.post('/signup', (req, res) => {
    const sql = "INSERT INTO login (`name`, `email`, `password`) VALUES (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.password,
    ];

    db.query(sql, [values], (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

app.post('/check-duplicate', (req, res) => {
    const sql = "SELECT * FROM login WHERE email = ?";
    db.query(sql, [req.body.email], (err, data) => {
        if (err) return res.json(err);
        return res.json({ exists: data.length > 0 });
    });
});

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM login WHERE email = ? AND password = ? ";

    db.query(sql, [req.body.email, req.body.password], (err, data) => {
        if (err) return res.json({ Message: "Error inside server" });
        if (data.length > 0) {
            req.session.username = data[0].name;
            req.session.useridx = data[0].idx;

            res.cookie('useridx', data[0].idx, {
                maxAge: 1000 * 60 * 60 * 24, // 1일 동안 유효
                httpOnly: true,  // 클라이언트 자바스크립트에서 접근 불가
                secure: false    // HTTPS 환경에서는 true로 설정해야 함
            });
            return res.json({ Login: true });
        } else {
            return res.json({ Login: false });
        }
    });
});

app.get('/logout', (req, res) => {
    console.log('로그아웃 요청 수신');
    res.clearCookie('login_token');
    res.clearCookie('useridx');
    return res.json({ Status: "Success" });
});

// multer 설정 (파일 업로드 경로와 파일명 설정)
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (file.fieldname === 'upload_imgs' || file.fieldname === 'upload_music') {
            cb(null, 'uploads/');
        } else if (file.fieldname === 'upload_imgs2') {
            cb(null, 'musicuploads/');
        } else if (file.fieldname === 'upload_music2') {
            cb(null, 'musicsound/');
        } else {
            cb(new Error('Unknown file type')); // 알 수 없는 파일 타입 에러 처리
        }
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); // 고유한 파일 이름 생성
    }
});

const upload = multer({ storage: storage });

// 글쓰기 API
app.post('/community_write', upload.fields([{ name: 'upload_imgs', maxCount: 10 }, { name: 'upload_music', maxCount: 1 }]), (req, res) => {
    const { titles, contents, names, idx, dates, views, likes } = req.body;

    const uploadMusic = req.files['upload_music'] ? req.files['upload_music'][0].filename : '';
    const uploadImgs = req.files['upload_imgs'] ? req.files['upload_imgs'].map(file => file.filename).join(', ') : '';

    const sql = `INSERT INTO community (names, dates, views, titles, likes, contents, upload_imgs, ids, upload_music) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [names, dates, views, titles, likes, contents, uploadImgs, idx, uploadMusic], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('서버 오류');
        }
        res.send({ message: '글이 업로드 되었습니다.' });
    });
});

app.post('/admin_upload', upload.fields([{ name: 'upload_imgs2', maxCount: 1 }, { name: 'upload_music2', maxCount: 1 }]), (req, res) => {
    const {titles, contents, dates, name, music_list, status} = req.body;

    const uploadMusic = req.files['upload_music2'] ? req.files['upload_music2'][0].filename : '';
    const uploadImgs = req.files['upload_imgs2'] ? req.files['upload_imgs2'].map(file => file.filename).join(', ') : '';

    //파일이나 다른 데이터가 유효한지 확인
    if (!titles || !contents || !music_list) {
        return res.status(400).send('필수 필드가 누락되었습니다.'); // 400 오류 반환
    }

    const sql = `INSERT INTO musiclist (name, artist, musicsrc, users, imgsrc, categorys, dates, status) VALUES(?,?,?,?,?,?,?,?)`;
    
    db.query(sql, [titles, contents, uploadMusic, name, uploadImgs, music_list, dates, status], (err, result) => {
        if(err){
            console.log(err);
            return res.status(500).send('서버 오류');
        }
        res.send({ message: '음악이 업로드 되었습니다.'});
    })
});

app.get('/community', (req, res) => {
    const page = parseInt(req.query.page) || 1;  // 요청된 페이지 번호, 기본값 1
    const limit = parseInt(req.query.limit) || 10;  // 페이지당 항목 수, 기본값 10
    const offset = (page - 1) * limit;  // 어느 항목부터 시작할지 계산

    // 게시물 데이터를 가져오는 SQL 쿼리
    const sql = `SELECT * FROM community ORDER BY idx DESC LIMIT ? OFFSET ?`;
    
    // 전체 게시물 수를 가져오는 SQL 쿼리 (페이지 계산용)
    const countSql = `SELECT COUNT(*) as total FROM community`;

    // 전체 게시물 수를 먼저 계산
    db.query(countSql, (err, countResult) => {
        if (err) return res.json(err);

        const totalPosts = countResult[0].total;  // 전체 게시물 수
        const totalPages = Math.ceil(totalPosts / limit);  // 전체 페이지 수 계산

        // 필요한 페이지의 게시물 데이터를 가져오기
        db.query(sql, [limit, offset], (err, data) => {
            if (err) return res.json(err);

            // 클라이언트로 게시물 데이터와 전체 페이지 수를 반환
            return res.json({
                posts: data,
                totalPages: totalPages
            });
        });
    });
});


// 수정된 부분: 게시물 조회
app.get('/posts/:id', (req, res) => {
    const postId = req.params.id;

    const sql = "SELECT * FROM community WHERE idx = ?"; // idx를 사용하여 게시물 검색
    db.query(sql, [postId], (err, data) => {
        if (err) {
            console.error('DB 조회 오류:', err);
            return res.status(500).send('Internal Server Error'); // 서버 오류 응답
        }

        if (data.length === 0) {
            return res.status(404).send('Post not found'); // 게시물이 존재하지 않을 경우
        }

        return res.status(200).json(data[0]); // 게시물이 존재하면 해당 게시물 반환
    });
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/musicuploads', express.static(path.join(__dirname, 'musicuploads')));
app.use('/musicsound', express.static(path.join(__dirname, 'musicsound')));

app.get('/musiclist', (req, res) => {
    const sqlQuery = 'SELECT * FROM musiclist'; // musiclist 테이블에서 모든 데이터 가져오기
  
    db.query(sqlQuery, (err, result) => {
      if (err) {
        console.log('데이터베이스 쿼리 오류:', err);
        res.status(500).json({ error: '데이터베이스 쿼리 오류' });
      } else {
        res.json(result); // 결과를 클라이언트로 전송
      }
    });
  });

  app.get('/musicdetail/:idx', (req, res) => {
    const idx = req.params.idx;
    db.query('SELECT * FROM musiclist WHERE idx = ?', [idx], (err, results) => {
      if (err) {
        console.error('쿼리 실행 오류:', err);
        return res.status(500).send('서버 오류');
      }
      if (results.length > 0) {
        res.json(results[0]); // 음악 정보를 JSON 형태로 반환
      } else {
        res.status(404).send('Music not found');
      }
    });
  });

  app.get('/posts/:id/comments', (req, res) => {
    const postId = req.params.id;

    // 댓글을 가져오는 SQL 쿼리 (comments 테이블에 post_id가 있다고 가정)
    const sql = "SELECT * FROM community_content WHERE comm_num = ?"; // post_id가 게시물 ID와 연결되어 있어야 함

    db.query(sql, [postId], (err, data) => {
        if (err) {
            console.error('DB 조회 오류:', err);
            return res.status(500).send('Internal Server Error');
        }

        return res.status(200).json(data); // 댓글 데이터 반환
    });
});

app.post('/posts/:id/comments', (req, res) => {
    const postId = req.params.id;  // 게시물의 ID를 URL에서 가져옴 (comm_num으로 사용)
    const { content, author, parentId } = req.body;
  
    // 부모 댓글의 idx 값을 ids 컬럼에 저장하기 위해 조회
    let parentIdx = 0;  // 부모 댓글의 idx 값을 저장할 변수, 없으면 0
    let depth = 0;  // 기본 depth를 0으로 설정

    if (parentId) {
        const parentSql = 'SELECT idx, depth FROM community_content WHERE idx = ?';
        db.query(parentSql, [parentId], (err, parentResult) => {
            if (err) {
                console.error("부모 댓글 조회 실패:", err);
                return res.status(500).send('부모 댓글 조회 실패');
            }
            if (parentResult.length > 0) {
                parentIdx = parentResult[0].idx;
                depth = parentResult[0].depth + 1;
            }

            insertComment(postId, content, author, depth, parentId, parentIdx, res);
        });
    } else {

        insertComment(postId, content, author, depth, parentId, parentIdx, res);
    }
});

app.put('/api/music/:id', (req, res) => {
    const idx = req.params.id;
    const { status } = req.body;

    db.query('UPDATE musiclist SET status = ? WHERE idx = ?', [status, idx], (err, result) => {
        if (err) {
        console.error(err);
        return res.status(500).json({ message: '서버 오류' });
        }
        res.status(200).json({ message: '상태가 성공적으로 업데이트되었습니다.' });
    });
});

// 댓글 삽입 로직을 함수로 분리
function insertComment(postId, content, author, depth, parentId, parentIdx, res) {
    const sql = `
        INSERT INTO community_content (names, content, comm_num, depth, dates, parents, ids)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [author, content, postId, depth, new Date(), parentId || 0, parentIdx], (err, result) => {
        if (err) {
            console.error("SQL 에러:", err);
            res.status(500).send('댓글 작성 실패');
        } else {
            res.status(201).send({
                message: '댓글 작성 성공',
                commentId: result.insertId,
                depth: depth,
                parentId: parentId || 0,
                ids: parentIdx
            });
        }
    });
}

app.get('/ApprovalInquiry/:idx', (req, res) => {
    const idx = req.params.idx;
    db.query('SELECT * FROM musiclist WHERE ids = ?', [idx], (err, results) => {
      if (err) {
        console.error('쿼리 실행 오류:', err);
        return res.status(500).send('서버 오류');
      }
      if (results.length > 0) {
        res.json(results);
      } else {
        res.status(404).send('Music not found');
      }
    });
  });

  app.post('/api/playlist/add', (req, res) => {
    const { useridx, userName, musicIdx } = req.body;
  
    if (!useridx || !musicIdx) {
      return res.status(400).json({ success: false, message: 'Invalid parameters' });
    }
  
    // 사용자 플레이리스트 검색
    const querySelect = 'SELECT playidx FROM playlist WHERE ids = ?';
    db.query(querySelect, [useridx], (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, error: err });
      }
  
      let updatedPlayidx = musicIdx.toString(); // 기본값
  
      if (results.length > 0) {
        // 기존 플레이리스트에 음악 추가
        const currentPlayidx = results[0].playidx.split('/');
        if (!currentPlayidx.includes(musicIdx.toString())) {
          updatedPlayidx = [...currentPlayidx, musicIdx].join('/');
        } else {
          return res.status(400).json({ success: false, message: 'Music already in playlist' });
        }
      }
  
      // 플레이리스트 업데이트 또는 삽입
      const queryInsertOrUpdate =
        results.length > 0
          ? 'UPDATE playlist SET playidx = ? WHERE ids = ?'
          : 'INSERT INTO playlist (ids, names, playidx) VALUES (?, ?, ?)';
      const params =
        results.length > 0 ? [updatedPlayidx, useridx] : [useridx, userName, updatedPlayidx];
  
      db.query(queryInsertOrUpdate, params, (err) => {
        if (err) {
          return res.status(500).json({ success: false, error: err });
        }
        res.json({ success: true, message: 'Music added to playlist' });
      });
    });
  });  

  app.delete('/api/playlist/remove', (req, res) => {
    const { useridx, musicIdx } = req.body;
  
    if (!useridx || !musicIdx) {
      return res.status(400).json({ success: false, message: 'Invalid parameters' });
    }
  
    const querySelect = 'SELECT playidx FROM playlist WHERE ids = ?';
    db.query(querySelect, [useridx], (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, error: err });
      }
  
      if (results.length > 0) {
        const currentPlayidx = results[0].playidx.split('/');
        const updatedPlayidx = currentPlayidx.filter((id) => id !== musicIdx.toString()).join('/');
  
        const queryUpdate = 'UPDATE playlist SET playidx = ? WHERE ids = ?';
        db.query(queryUpdate, [updatedPlayidx, useridx], (err) => {
          if (err) {
            return res.status(500).json({ success: false, error: err });
          }
          res.json({ success: true, message: 'Music removed from playlist' });
        });
      } else {
        res.status(404).json({ success: false, message: 'Playlist not found' });
      }
    });
  });
  
  
  app.get('/api/playlist', (req, res) => {
    const { useridx } = req.query;
  
    if (!useridx) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }
  
    const query = 'SELECT playidx FROM playlist WHERE ids = ?';
    db.query(query, [useridx], (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, error: err });
      }
  
      if (results.length > 0) {
        const playidx = results[0].playidx.split('/').map(Number);
  
        const musicQuery = `SELECT * FROM musiclist WHERE idx IN (?) ORDER BY FIELD(idx, ${playidx.join(',')})`;
        db.query(musicQuery, [playidx], (err, musicResults) => {
          if (err) {
            return res.status(500).json({ success: false, error: err });
          }
          res.json({ success: true, playlist: musicResults });
        });
      } else {
        res.json({ success: true, playlist: [] });
      }
    });
  });
  
  
  

app.listen(8081, () => {
    console.log("listening");
});