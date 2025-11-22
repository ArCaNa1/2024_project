import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');

    const [values, setValues] = useState({
        email : '',
        password : ''
    })

    const navigate = useNavigate();

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: [event.target.value]}))
    }
    axios.defaults.withCredentials = true;

    useEffect(() => {
        axios.get('http://localhost:8081')
        .then(res => {
          if(res.data.valid){
            navigate('/');
          } else {
            navigate('/login')
          }
        })
        .catch(err => console.log(err))
      }, [])

    function handleSubmit(event){
        event.preventDefault();
        axios.post('http://localhost:8081/login', values)
        .then(res => {
            if(res.data.Login){
              alert('로그인 되었습니다.')
                navigate('/');
            } else {
                alert("아이디 혹은 비밀번호를 확인해주세요.");
            }
            console.log(res);
            
        })
        .catch(err => console.log(err));
    }

  return (
    <div style={{ Zindex : 1000 }} className='d-flex vh-100 justify-content-center align-items-center'>
        <div className='p-3 bg-white w-25'>
            <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Enter Email" name="email" className='form-control' onChange={handleInput} />
                    {/* <input type="email" placeholder="Enter Email" className='form-control' onChange={e => setEmail(e.target.value)} /> */}
                </div>
                <div className='mb-3'>
                    <label htmlFor="password">password</label>
                    <input type="password" placeholder="Enter password" name="password" className='form-control' onChange={handleInput}  />
                </div>
                <button className='btn btn-success'>Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login