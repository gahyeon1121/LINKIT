import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../login.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('아이디와 비밀번호를 모두 입력해 주세요.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('linkit_users') || '[]');
    const matchedUser = users.find((u) => u.email === email);

    if (!matchedUser) {
      setErrorMsg('존재하지 않는 회원입니다. 아이디를 확인하거나 회원가입을 해주세요.');
      return;
    }

    if (matchedUser.password !== password) {
      setErrorMsg('아이디 또는 비밀번호를 확인해 주세요.');
      return;
    }

    localStorage.setItem('linkit_current_user', email);
    navigate('/home');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <button type="button" className="back-btn" onClick={() => navigate('/')} title="홈으로">
          ←
        </button>
        <div className="auth-card">
          <h2>LINKIT</h2>
          <p className="sub-title">다시 오신 것을 환영합니다</p>

          {errorMsg && <div className="error-alert">⚠️ {errorMsg}</div>}

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="이메일 또는 아이디"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="submit-btn">로그인하기</button>
          </form>

          <div className="signup-link-box">
            <p>아직 계정이 없으신가요?</p>
            <button type="button" onClick={() => navigate('/signup')}>회원가입하러 가기</button>
          </div>
        </div>
      </div>

      <div className="auth-side-branding">
        <div className="auth-side-logo">LINKIT</div>
        <p className="auth-side-desc">
          개발 레퍼런스부터 취미 아티클까지,<br />
          나만의 링크 컬렉션을 가장 깔끔하게 관리하세요.
        </p>
      </div>
    </div>
  );
}
