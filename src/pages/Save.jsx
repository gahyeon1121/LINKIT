import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../save.css';

export default function Save() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    url: '',
    title: '',
    siteName: '',
    category: '개발',
    tags: '',
    desc: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.url.trim() || !form.title.trim()) {
      alert('링크 주소와 제목은 필수 입력 사항입니다.');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('linkit_links') || '[]');
    const newLink = {
      id: Date.now(),
      title: form.title.trim(),
      tags: form.tags
        ? form.tags
            .split(/[\s,]+/)
            .filter(Boolean)
            .map((t) => (t.startsWith('#') ? t : `#${t}`))
        : [],
      desc: form.desc.trim(),
      url: form.url.trim(),
      siteName: form.siteName.trim(),
      category: form.category || '개발',
      isFavorite: false,
      createdAt: Date.now(),
    };

    saved.push(newLink);
    localStorage.setItem('linkit_links', JSON.stringify(saved));
    navigate('/home');
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <button type="button" className="back-title-btn" onClick={() => navigate('/home')}>
          ← 새 링크 저장하기
        </button>

        <form onSubmit={handleSave} className="form-grid">
          <div className="form-left">
            <div className="field">
              <label>링크 주소 <span className="req">*</span></label>
              <input
                type="text"
                name="url"
                placeholder="https://example.com"
                value={form.url}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>제목 <span className="req">*</span></label>
              <input
                type="text"
                name="title"
                placeholder="링크 제목 입력"
                value={form.title}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>사이트 이름</label>
              <input
                type="text"
                name="siteName"
                placeholder="예: 공식 문서, 벨로그, 유튜브"
                value={form.siteName}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>카테고리</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="개발">개발</option>
                <option value="취미">취미</option>
                <option value="기타">기타</option>
              </select>
            </div>
          </div>

          <div className="form-right">
            <div className="field">
              <label>태그</label>
              <input
                type="text"
                name="tags"
                placeholder="공백으로 구분 (예: React Frontend 공부)"
                value={form.tags}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>메모</label>
              <textarea
                name="desc"
                placeholder="이 링크에 대한 간단한 메모를 남겨보세요"
                rows="6"
                value={form.desc}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => navigate('/home')}>취소</button>
              <button type="submit" className="save-btn">저장하기</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
