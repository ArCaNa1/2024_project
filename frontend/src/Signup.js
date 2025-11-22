import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import axios from 'axios'

function Signup() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password : ''
  })

  const navigate = useNavigate();

  const handleChange = (event) => {
    setValues({...values, [event.target.name]:event.target.value})
  }
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // 아이디 중복 체크
      const checkResponse = await axios.post('http://localhost:8081/check-duplicate', { email: values.email });
      
      if (checkResponse.data.exists) {
        alert('이미 존재하는 이메일입니다.');
        return;
      }
  
      // 회원가입
      const res = await axios.post('http://localhost:8081/signup', values);
      alert('회원가입에 성공하셨습니다.');
      console.log(res);
      navigate('/login');
    } catch (err) {
      alert('모든 정보를 기입해야 합니다.');
      console.log(err);
    }
  }

  return (
    <div className='d-flex w-100 vh-100 bg-primary justify-content-center align-items-center' >
      <div className="bg-white p-3 rounded w-25">
        <h2>Sign-Up</h2>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name"><strong>Name</strong></label>
              <input type="text" placeholder='Enter Name' name='name' className='form-control rounded-0' onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label htmlFor="email"><strong>email</strong></label>
              <input type="email" placeholder='Enter email' name='email' className='form-control rounded-0' onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label htmlFor="password"><strong>password</strong></label>
              <input type="password" placeholder='Enter password' name='password' className='form-control rounded-0' onChange={handleChange} />
            </div>
            <button type='submit' className='btn btn-success w-100 rounded-0'>Sign up</button>
            <p>You are agress to aour terms and policies</p>
            <a to="/" className='btn btn-default border w-100 bg-light rounded-0 text-decoration'>Login</a>
        </form>
      </div>
    </div>
  )
}

export default Signup
