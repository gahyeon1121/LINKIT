import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../save.css';

export default function Update() {
  const navigate = useNavigate();
  const location = useLocation();
  const targetLink = location.state?.link || {
    id: Date.now(),
    url: '',
    title: '',
    siteName: '',
    category: '개발',
    tags: [],
    desc: '',
  };

  const [form, setForm] = useState({
    url: targetLink.url,
    title: targetLink.title,
    siteName: targetLink.siteName || '',
    category: targetLink.category || '개발',
    tags: Array.isArray(targetLink.tags) ? targetLink.tags.join(' ') : '',
    desc: targetLink.desc || '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!form.url.trim() || !form.title.trim()) {
      alert('링크 주소와 제목은 필수 입력 사항입니다.');
      return;
    }

    const saved = JSON.parse(localStorage.getItem('linkit_links') || '[]');
    const updated = saved.map((item) =>
      item.id === targetLink.id
        ? {
            ...item,
            ...form,
            url: form.url.trim(),
            title: form.title.trim(),
            siteName: form.siteName.trim(),
            desc: form.desc.trim(),
            tags: form.tags
              ? form.tags
                  .split(/[\s,]+/)
                  .filter(Boolean)
                  .map((t) => (t.startsWith('#') ? t : `#${t}`))
              : [],
          }
        : item
    );

    localStorage.setItem('linkit_links', JSON.stringify(updated));
    navigate('/home');
  };

  return (
    <div className="form-wrapper">
      <div className="form-box">
        <button type="button" className="back-title-btn" onClick={() => navigate('/home')}>
          ← 링크 수정하기
        </button>

        <form onSubmit={handleUpdate} className="form-grid">
          <div className="form-left">
            <div className="field">
              <label>링크 주소 <span className="req">*</span></label>
              <input
                type="text"
                name="url"
                value={form.url}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>제목 <span className="req">*</span></label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>사이트 이름</label>
              <input
                type="text"
                name="siteName"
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
                value={form.tags}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label>메모</label>
              <textarea
                name="desc"
                rows="6"
                value={form.desc}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => navigate('/home')}>취소</button>
              <button type="submit" className="save-btn">수정 완료</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
