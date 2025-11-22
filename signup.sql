-- phpMyAdmin SQL Dump
-- version 5.1.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- 생성 시간: 24-12-05 22:25
-- 서버 버전: 10.4.18-MariaDB
-- PHP 버전: 8.0.3

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 데이터베이스: `signup`
--

-- --------------------------------------------------------

--
-- 테이블 구조 `community`
--

CREATE TABLE `community` (
  `idx` int(11) NOT NULL,
  `names` varchar(100) NOT NULL,
  `dates` date NOT NULL,
  `views` int(11) NOT NULL,
  `titles` varchar(100) NOT NULL,
  `likes` int(11) NOT NULL,
  `contents` varchar(100) NOT NULL,
  `upload_imgs` varchar(100) DEFAULT NULL,
  `ids` int(11) NOT NULL,
  `upload_music` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- 테이블의 덤프 데이터 `community`
--

INSERT INTO `community` (`idx`, `names`, `dates`, `views`, `titles`, `likes`, `contents`, `upload_imgs`, `ids`, `upload_music`) VALUES
(6, '김지환', '2024-09-23', 0, '안녕하세요', 0, '반갑습니다', '1727106358823-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(7, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', '1727139384057-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(8, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', NULL, 1, ''),
(9, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', '1727143872296-íë©´ ìº¡ì² 2024-09-09 113014.png', 1, ''),
(11, '김지환', '2024-09-24', 0, '신곡', 0, '좋은노래', '1727186915479-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(12, '김지환', '2024-09-23', 0, '안녕하세요', 0, '반갑습니다', '1727106358823-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(13, '김지환', '2024-09-23', 0, '안녕하세요', 0, '반갑습니다', '1727106358823-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(14, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', '1727139384057-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(15, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', NULL, 1, ''),
(16, '김지환', '2024-09-24', 0, '안녕하세요', 0, '반갑습니다', '1727143872296-íë©´ ìº¡ì² 2024-09-09 113014.png', 1, ''),
(17, '김지환', '2024-09-24', 0, '신곡', 0, '좋은노래', '1727186915479-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(18, '김지환', '2024-09-23', 0, '안녕하세요', 0, '반갑습니다', '1727106358823-íë©´ ìº¡ì² 2024-09-09 110032.png', 1, ''),
(19, '김지환', '2024-09-30', 0, '안녕하세요', 0, '반갑습니다', '1727675487756-íë©´ ìº¡ì² 2024-09-23 172023.png', 1, '1727675487758-Valley_of_Spies.mp3'),
(20, '김지환', '2024-09-30', 0, '안녕하세요', 0, '반갑습니다', '1727685211716-ì¤í¬ë¦°ì· 2024-09-24 231711.png, 1727685211721-ì¤í¬ë¦°ì· 2024-09-24 231730.png', 1, '1727685211724-Far_Apart.mp3');

-- --------------------------------------------------------

--
-- 테이블 구조 `community_content`
--

CREATE TABLE `community_content` (
  `idx` int(11) NOT NULL,
  `names` varchar(20) NOT NULL,
  `content` varchar(200) NOT NULL,
  `comm_num` int(10) NOT NULL,
  `depth` int(10) NOT NULL,
  `dates` date NOT NULL,
  `parents` int(10) NOT NULL,
  `ids` int(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- 테이블의 덤프 데이터 `community_content`
--

INSERT INTO `community_content` (`idx`, `names`, `content`, `comm_num`, `depth`, `dates`, `parents`, `ids`) VALUES
(1, '김지환', '안', 20, 0, '2024-10-07', 0, 0),
(2, '김지환', '녕', 20, 0, '2024-10-07', 0, 0),
(83, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(84, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(85, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(86, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 1, '2024-10-09', 2, 2),
(87, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 0, '2024-10-09', 0, 0),
(88, '김지환', 'ㅁㄴㅇㅁ', 20, 1, '2024-10-09', 83, 83),
(89, '김지환', 'ㅁㄴㅇㄴㅁ', 20, 1, '2024-10-09', 84, 84),
(90, '김지환', 'ㅁㄴㅇㄴ', 20, 2, '2024-10-09', 89, 89),
(91, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 2, '2024-10-09', 89, 89),
(92, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 1, '2024-10-09', 84, 84),
(93, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 3, '2024-10-09', 91, 91),
(94, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 2, '2024-10-09', 89, 89),
(95, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 1, '2024-10-09', 83, 83),
(96, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 2, '2024-10-09', 88, 88),
(97, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 3, '2024-10-09', 96, 96),
(98, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 2, '2024-10-09', 88, 88),
(99, '김지환', '제발 되라', 20, 0, '2024-10-09', 0, 0),
(100, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(101, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 1, '2024-10-09', 99, 99),
(102, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 1, '2024-10-09', 100, 100),
(103, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(104, '김지환', 'ㅁㄴㅇㅁㄴ', 20, 1, '2024-10-09', 103, 103),
(105, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(106, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(107, '김지환', 'ㅁㄴㅇㅁㄴㅇ', 20, 0, '2024-10-09', 0, 0),
(108, '김지환', 'asdasd', 19, 0, '2024-10-09', 0, 0),
(109, '김지환', 'asdad', 19, 1, '2024-10-09', 108, 108),
(110, '김지환', 'asdasd', 19, 2, '2024-10-09', 109, 109),
(111, '김지환', 'asdad', 19, 2, '2024-10-09', 109, 109),
(112, '김지환', 'asdasdasd', 19, 3, '2024-10-09', 110, 110),
(113, '김지환', 'asdad', 19, 2, '2024-10-09', 109, 109),
(114, '김지환', 'asdasdasd', 19, 2, '2024-10-09', 109, 109),
(115, '김지환', 'asdsad', 19, 3, '2024-10-09', 111, 111);

-- --------------------------------------------------------

--
-- 테이블 구조 `login`
--

CREATE TABLE `login` (
  `idx` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- 테이블의 덤프 데이터 `login`
--

INSERT INTO `login` (`idx`, `name`, `email`, `password`) VALUES
(1, '김지환', 'jihwan0204194@naver.com', '1234'),
(2, '김지환2', 'jihwan0204191@naver.com', '1234'),
(3, '김지환', 'jihwan0204195@naver.com', '1234'),
(4, '김지환', 'jihwan0204196@naver.com', '1234'),
(5, 'admin', 'admin@naver.com', '1234');

-- --------------------------------------------------------

--
-- 테이블 구조 `musiclist`
--

CREATE TABLE `musiclist` (
  `idx` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `artist` varchar(100) NOT NULL,
  `musicsrc` varchar(100) NOT NULL,
  `users` varchar(100) NOT NULL,
  `imgsrc` varchar(100) NOT NULL,
  `categorys` varchar(100) NOT NULL,
  `dates` date NOT NULL,
  `status` int(11) NOT NULL,
  `ids` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- 테이블의 덤프 데이터 `musiclist`
--

INSERT INTO `musiclist` (`idx`, `name`, `artist`, `musicsrc`, `users`, `imgsrc`, `categorys`, `dates`, `status`, `ids`) VALUES
(1, 'The Weeknd', 'Blinding Lights', 'https://www.youtube.com/watch?v=4NRXx6U8ABQ', 'admin', '1.jpg', 'Pop Music', '2024-09-30', 0, 5),
(2, 'Dua Lipa', 'Levitating', 'https://www.youtube.com/watch?v=TUVcZfQe-Kw', 'admin', '2.jpg', 'Pop Music', '2024-09-30', 0, 5),
(3, 'Ed Sheeran', 'Shape of You', 'https://www.youtube.com/watch?v=JGwWNGJdvx8', 'admin', '3.jpg', 'Pop Music', '2024-09-30', 0, 5),
(4, 'Taylor Swift', 'Shake It Off', 'https://www.youtube.com/watch?v=nfWlot6h_JM', 'admin', '4.jpg', 'Pop Music', '2024-09-30', 0, 5),
(5, 'Katy Perry', 'Roar', 'https://www.youtube.com/watch?v=CevxZvSJLk8', 'admin', '5.jpg', 'Pop Music', '2024-09-30', 0, 5),
(6, 'Eminem', 'Lose Yourself', 'https://www.youtube.com/watch?v=_Yhyp-_hX2s', 'admin', '6.jpg', 'Hip-Hop/Rap', '2024-09-30', 0, 5),
(7, 'Kendrick Lamar', 'HUMBLE.', 'https://www.youtube.com/watch?v=tvTRZJ-4EyI', 'admin', '7.jpg', 'Hip-Hop/Rap', '2024-09-30', 0, 5),
(8, 'Drake', 'God\'s Plan', 'https://www.youtube.com/watch?v=xpVfcZ0ZcFM', 'admin', '8.jpg', 'Hip-Hop/Rap', '2024-09-30', 0, 5),
(9, 'Cardi B', 'WAP (feat. Megan Thee Stallion)', 'https://www.youtube.com/watch?v=hsm4poTWjMs', 'admin', '9.jpg', 'Hip-Hop/Rap', '2024-09-30', 0, 5),
(10, 'Travis Scott', 'SICKO MODE', 'https://www.youtube.com/watch?v=6ONRf7h3Mdk', 'admin', '10.jpg', 'Hip-Hop/Rap', '2024-09-30', 0, 5),
(11, 'Marshmello & Bastille', 'Happier', 'https://www.youtube.com/watch?v=m7Bc3pLyij0', 'admin', '11.jpg', 'Electronic/Dance', '2024-09-30', 0, 5),
(12, 'Kygo, Whitney Houston', 'Higher Love', 'https://www.youtube.com/watch?v=dTYOkcRH220', 'admin', '12.jpg', 'Electronic/Dance', '2024-09-30', 0, 5),
(13, 'Avicii', 'Wake Me Up', 'https://www.youtube.com/watch?v=IcrbM1l_BoI', 'admin', '13.jpg', 'Electronic/Dance', '2024-09-30', 0, 5),
(14, 'Zedd, Maren Morris, Grey', 'The Middle', 'https://www.youtube.com/watch?v=M3mJkSqZbX4', 'admin', '14.jpg', 'Electronic/Dance', '2024-09-30', 0, 5),
(15, 'David Guetta', 'Titanium (feat. Sia)', 'https://www.youtube.com/watch?v=JRfuAukYTKg', 'admin', '15.jpg', 'Electronic/Dance', '2024-09-30', 0, 5),
(16, 'Nirvana', 'Smells Like Teen Spirit', 'https://www.youtube.com/watch?v=hTWKbfoikeg', 'admin', '16.jpg', 'Rock', '2024-09-30', 0, 5),
(17, 'Queen', 'Bohemian Rhapsody', 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ', 'admin', '17.jpg', 'Rock', '2024-09-30', 0, 5),
(18, 'Linkin Park', 'In the End', 'https://www.youtube.com/watch?v=eVTXPUF4Oz4', 'admin', '18.jpg', 'Rock', '2024-09-30', 0, 5),
(19, 'The Killers', 'Mr. Brightside', 'https://www.youtube.com/watch?v=gGdGFtwCNBE', 'admin', '19.jpg', 'Rock', '2024-09-30', 0, 5),
(20, 'Red Hot Chili Peppers', 'Californication', 'https://www.youtube.com/watch?v=YlUKcNNmywk', 'admin', '20.jpg', 'Rock', '2024-09-30', 0, 5),
(21, 'Alicia Keys', 'If I Ain\'t Got You', 'https://www.youtube.com/watch?v=Ju8Hr50Ckwk', 'admin', '21.jpg', 'R&B/Soul', '2024-09-30', 0, 5),
(22, 'John Legend', 'All of Me', 'https://www.youtube.com/watch?v=450p7goxZqg', 'admin', '22.jpg', 'R&B/Soul', '2024-09-30', 0, 5),
(23, 'Foo Fighters', 'Everlong', 'https://www.youtube.com/watch?v=eBG7P-K-r1Y', 'admin', '23.jpg', 'R&B/Soul', '2024-09-30', 0, 5),
(24, 'Beyoncé', 'Halo', 'https://www.youtube.com/watch?v=bqIxCtEveG8', 'admin', '24.jpg', 'R&B/Soul', '2024-09-30', 0, 5),
(25, 'Miguel', 'Adorn', 'https://www.youtube.com/watch?v=8dM5QYdTo08', 'admin', '25.jpg', 'R&B/Soul', '2024-09-30', 0, 5),
(26, '안녕하세요', '반갑습니다', '1730124991090-Valley_of_Spies.mp3', '김지환', '1730124991087-íë©´ ìº¡ì² 2024-10-09 165118.png', 'Hip-Hop/Rap', '2024-10-28', 0, 1),
(27, '안녕하세요', '반갑습니다', '1730128223503-Far_Apart.mp3', '김지환', '1730128223500-íë©´ ìº¡ì² 2024-10-09 170606.png', 'Electronic/Dance', '2024-10-28', 0, 1),
(28, 'dasdasdasddsd', 'asadsdasd', '1730205168620-Valley_of_Spies.mp3', '김지환', '1730205168619-ì¬ì§ì.png', 'R&B/Soul', '2024-10-29', 1, 1),
(29, '듣기 좋은 노래', '음악의 신', '1730211875873-Burkinelectric.mp3', '김지환', '1730211875870-íë©´ ìº¡ì² 2024-10-29 232219.png', 'R&B/Soul', '2024-10-29', 0, 1);

-- --------------------------------------------------------

--
-- 테이블 구조 `playlist`
--

CREATE TABLE `playlist` (
  `idx` int(11) NOT NULL,
  `ids` int(11) NOT NULL,
  `names` varchar(20) NOT NULL,
  `playidx` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- 테이블의 덤프 데이터 `playlist`
--

INSERT INTO `playlist` (`idx`, `ids`, `names`, `playidx`) VALUES
(0, 2, '김지환2', '2/4/10'),
(1, 1, '김지환', '9/1/6/3/23');

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `community`
--
ALTER TABLE `community`
  ADD PRIMARY KEY (`idx`);

--
-- 테이블의 인덱스 `community_content`
--
ALTER TABLE `community_content`
  ADD PRIMARY KEY (`idx`);

--
-- 테이블의 인덱스 `login`
--
ALTER TABLE `login`
  ADD PRIMARY KEY (`idx`);

--
-- 테이블의 인덱스 `musiclist`
--
ALTER TABLE `musiclist`
  ADD PRIMARY KEY (`idx`);

--
-- 테이블의 인덱스 `playlist`
--
ALTER TABLE `playlist`
  ADD PRIMARY KEY (`idx`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `community`
--
ALTER TABLE `community`
  MODIFY `idx` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- 테이블의 AUTO_INCREMENT `community_content`
--
ALTER TABLE `community_content`
  MODIFY `idx` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=116;

--
-- 테이블의 AUTO_INCREMENT `login`
--
ALTER TABLE `login`
  MODIFY `idx` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- 테이블의 AUTO_INCREMENT `musiclist`
--
ALTER TABLE `musiclist`
  MODIFY `idx` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
