import React from "react";
import { Helmet } from 'react-helmet';
import { Route, Routes } from 'react-router-dom';
import Signup from "./Signup";
import Home from "./Home";
import Login from "./Login";
import Community from "./Community";
import Community_write from "./Community_write";
import PostDetail from './PostDetail';
import MusicDetail from './MusicDetail';
import AdminUpload from "./AdminUpload";
import Approval_list from "./Approval_list";
import Approval_check from "./Approval_check";
import Approval_inquiry from "./Approval_inquiry";
import Myplaylist from "./Myplaylist";
import { PlayerProvider } from "./PlayerProvider";
import { PlayerContext } from './PlayerProvider';

function App() {
  return (
    <PlayerProvider> {/* PlayerProvider로 Routes 감싸기 */}
      <Helmet>
        <title>Music & Start</title> {/* 원하는 제목으로 설정 */}
        <meta name="description" content="This is a custom description for my app." />
      </Helmet>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Community" element={<Community />} />
        <Route path="/Community_write" element={<Community_write />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/musicdetail/:idx" element={<MusicDetail />} />
        <Route path="/AdminUpload" element={<AdminUpload />} />
        <Route path="/Approval_list" element={<Approval_list/>} />
        <Route path="/Approval_check" element={<Approval_check/>} />
        <Route path="/Approval_inquiry" element={<Approval_inquiry/>} />
        <Route path="/Myplaylist" element={<Myplaylist/>} />
      </Routes>
      {/* 전역 플레이어 UI는 PlayerProvider 내부에 있으므로 별도 추가 필요 없음 */}
    </PlayerProvider>
  );
}

export default App;
