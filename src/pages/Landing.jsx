import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../landing.css';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1 className="logo">LINKIT</h1>
        <div className="auth-btns">
          <button className="btn-outline" onClick={() => navigate('/login')}>로그인</button>
          <button className="btn-primary" onClick={() => navigate('/signup')}>회원가입</button>
        </div>
      </header>

      <main className="landing-content">
        <span className="landing-badge">스마트 북마크 & 링크 매니저</span>
        <h2>
          여기저기 흩어진 링크,<br />
          이제 한곳에서 스마트하게 정리하세요
        </h2>
        <p>
          메신저 나에게 보내기, 메모장에 쌓여만 가던 유용한 URL을<br />
          카테고리와 태그로 깔끔하게 저장하고 순식간에 찾아보세요.
        </p>

        <div className="center-btns">
          <button className="btn-primary btn-lg" onClick={() => navigate('/login')}>
            지금 시작하기
          </button>
          <button className="btn-outline btn-lg" onClick={() => navigate('/signup')}>
            무료 회원가입
          </button>
        </div>
      </main>
    </div>
  );
}
