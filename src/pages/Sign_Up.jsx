import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../signup.css';

export default function Sign_Up() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setErrorMsg('모든 항목을 입력해 주세요.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('비밀번호가 일치하지 않습니다. 비밀번호를 확인해 주세요.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('linkit_users') || '[]');
    if (users.some((u) => u.email === email)) {
      setErrorMsg('이미 존재하는 이메일 계정입니다.');
      return;
    }

    users.push({ email, password });
    localStorage.setItem('linkit_users', JSON.stringify(users));
    alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
    navigate('/login');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <button type="button" className="back-btn" onClick={() => navigate('/login')} title="로그인으로">
          ←
        </button>
        <div className="auth-card">
          <h2>LINKIT</h2>
          <p className="sub-title">새 계정 만들기</p>

          {errorMsg && <div className="error-alert">⚠️ {errorMsg}</div>}

          <form onSubmit={handleSignUp}>
            <input
              type="text"
              placeholder="이메일 입력"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="비밀번호 확인"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button type="submit" className="submit-btn">회원가입하기</button>
          </form>
        </div>
      </div>

      <div className="auth-side-branding">
        <div className="auth-side-logo">LINKIT</div>
        <p className="auth-side-desc">
          단 몇 초 만에 가입하고<br />
          흩어진 북마크들을 한곳에 모아보세요.
        </p>
      </div>
    </div>
  );
}
