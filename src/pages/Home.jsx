import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const DEFAULT_LINKS = [
  {
    id: 1,
    title: 'React 공식 문서',
    tags: ['#React', '#Frontend', '#개발'],
    desc: 'React 공부할 때 참고하는 공식 문서 사이트',
    url: 'https://react.dev',
    siteName: 'React',
    category: '개발',
    isFavorite: true,
    createdAt: 1000,
  },
  {
    id: 2,
    title: 'MDN Web Docs',
    tags: ['#JavaScript', '#CSS', '#Web'],
    desc: '웹 표준 및 자바스크립트 레퍼런스 검색용',
    url: 'https://developer.mozilla.org',
    siteName: 'MDN',
    category: '개발',
    isFavorite: false,
    createdAt: 2000,
  },
];

// http/https 프로토콜이 없을 때 자동으로 붙여주는 헬퍼 함수
const formatUrl = (rawUrl) => {
  if (!rawUrl) return '#';
  const trimmed = rawUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

export default function Home() {
  const navigate = useNavigate();

  const [links, setLinks] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [isFavoriteOnly, setIsFavoriteOnly] = useState(false);
  const [isRecentOnly, setIsRecentOnly] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 현재 로그인한 계정
  const currentUser =
    localStorage.getItem('linkit_current_user') || 'guest@linkit.com';

  // 프로필 관련 상태
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [profileImage, setProfileImage] = useState('');

  // 비밀번호 변경 관련 상태
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const fileInputRef = useRef(null);

  // 저장된 프로필 정보 불러오기
  useEffect(() => {
    const users = JSON.parse(
      localStorage.getItem('linkit_users') || '[]'
    );

    const user = users.find(
      (item) => item.email === currentUser
    );

    const savedName =
      user?.displayName || currentUser.split('@')[0];

    setProfileName(savedName);
    setNameInput(savedName);
    setProfileImage(user?.profileImage || '');
  }, [currentUser]);

  // 프로필 사진 선택
  const handleProfileImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 선택할 수 있습니다.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = reader.result;
      const users = JSON.parse(
        localStorage.getItem('linkit_users') || '[]'
      );

      const updatedUsers = users.map((user) =>
        user.email === currentUser
          ? { ...user, profileImage: imageData }
          : user
      );

      localStorage.setItem(
        'linkit_users',
        JSON.stringify(updatedUsers)
      );

      setProfileImage(imageData);
      e.target.value = '';
    };

    reader.readAsDataURL(file);
  };

  // 프로필 사진 삭제
  const handleProfileImageDelete = () => {
    const users = JSON.parse(
      localStorage.getItem('linkit_users') || '[]'
    );

    const updatedUsers = users.map((user) =>
      user.email === currentUser
        ? { ...user, profileImage: '' }
        : user
    );

    localStorage.setItem(
      'linkit_users',
      JSON.stringify(updatedUsers)
    );

    setProfileImage('');
  };

  // 닉네임 변경
  const handleNameSave = () => {
    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      alert('이름을 입력해 주세요.');
      return;
    }

    const users = JSON.parse(
      localStorage.getItem('linkit_users') || '[]'
    );

    const updatedUsers = users.map((user) =>
      user.email === currentUser
        ? { ...user, displayName: trimmedName }
        : user
    );

    localStorage.setItem(
      'linkit_users',
      JSON.stringify(updatedUsers)
    );

    setProfileName(trimmedName);
    setNameInput(trimmedName);
    alert('이름이 변경되었습니다.');
  };

  // 비밀번호 변경
  const handlePasswordChange = () => {
    const users = JSON.parse(
      localStorage.getItem('linkit_users') || '[]'
    );

    const userIndex = users.findIndex(
      (user) => user.email === currentUser
    );

    if (userIndex === -1) {
      alert('사용자 정보를 찾을 수 없습니다.');
      return;
    }

    if (users[userIndex].password !== currentPassword) {
      alert('현재 비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!newPassword || !confirmPassword) {
      alert('새 비밀번호를 모두 입력해 주세요.');
      return;
    }

    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

    if (!passwordRegex.test(newPassword)) {
      alert(
        '비밀번호는 8자 이상이며 영문, 숫자, 특수문자를 포함해야 합니다.'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('새 비밀번호가 일치하지 않습니다.');
      return;
    }

    users[userIndex].password = newPassword;
    localStorage.setItem('linkit_users', JSON.stringify(users));
    alert('비밀번호가 변경되었습니다.');

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  // 로그아웃
  const handleLogout = () => {
    localStorage.removeItem('linkit_current_user');
    navigate('/login');
  };

  // 다른 계정 추가
  const handleAddAccount = () => {
    setProfileOpen(false);
    navigate('/login');
  };

  // 링크 불러오기
  useEffect(() => {
    const saved = localStorage.getItem('linkit_links');
    if (saved) {
      setLinks(JSON.parse(saved));
    } else {
      setLinks(DEFAULT_LINKS);
      localStorage.setItem(
        'linkit_links',
        JSON.stringify(DEFAULT_LINKS)
      );
    }
  }, []);

  // 링크 저장
  const saveToLocalStorage = (updated) => {
    setLinks(updated);
    localStorage.setItem('linkit_links', JSON.stringify(updated));
  };

  // 즐겨찾기
  const toggleFavorite = (id) => {
    const updated = links.map((link) =>
      link.id === id
        ? { ...link, isFavorite: !link.isFavorite }
        : link
    );
    saveToLocalStorage(updated);
  };

  // 링크 삭제
  const handleDelete = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      const updated = links.filter((link) => link.id !== id);
      saveToLocalStorage(updated);
    }
  };

  // URL 클립보드 복사
  const handleCopyUrl = async (id, url) => {
    const targetUrl = formatUrl(url);
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      alert('클립보드 복사에 실패했습니다.');
    }
  };

  // 검색 및 필터링
  let filtered = links.filter((link) => {
    const q = search.toLowerCase();

    const matchSearch =
      link.title.toLowerCase().includes(q) ||
      (link.desc && link.desc.toLowerCase().includes(q)) ||
      (link.siteName && link.siteName.toLowerCase().includes(q)) ||
      link.tags.some((t) => t.toLowerCase().includes(q));

    const matchCategory =
      selectedCategory === '전체' ||
      link.category === selectedCategory;

    const matchFav = !isFavoriteOnly || link.isFavorite;

    return matchSearch && matchCategory && matchFav;
  });

  if (isRecentOnly) {
    filtered = [...filtered].sort((a, b) => b.createdAt - a.createdAt);
  }

  const displayName = profileName || currentUser.split('@')[0];

  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="메뉴 열기"
          >
            ☰
          </button>
          <h1
            className="logo"
            onClick={() => {
              setSelectedCategory('전체');
              setIsFavoriteOnly(false);
              setIsRecentOnly(false);
              navigate('/home');
            }}
          >
            LINKIT
          </h1>
        </div>

        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="제목, 태그, 메모로 링크 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 프로필 영역 */}
        <div className="user-profile">
          <button
            type="button"
            className="profile-trigger"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
          >
            {profileImage ? (
              <img
                className="user-avatar-image"
                src={profileImage}
                alt="프로필 사진"
              />
            ) : (
              <span className="user-avatar-default">
                {displayName.charAt(0).toUpperCase()}
              </span>
            )}

            <span className="profile-name-text">{displayName}님</span>
            <span className="profile-arrow">⌄</span>
          </button>

          {/* 프로필 설정 메뉴 */}
          {profileOpen && (
            <div className="profile-menu">
              <div className="profile-menu-title">프로필 설정</div>

              <div className="profile-image-setting">
                {profileImage ? (
                  <img src={profileImage} alt="프로필 미리보기" />
                ) : (
                  <div className="profile-image-placeholder">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="profile-image-actions">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                  >
                    이미지 변경
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImage}
                    hidden
                  />

                  {profileImage && (
                    <button
                      type="button"
                      className="profile-remove-image"
                      onClick={handleProfileImageDelete}
                    >
                      사진 삭제
                    </button>
                  )}
                </div>
              </div>

              <label className="profile-name-label" htmlFor="profile-name">
                이름 변경
              </label>

              <div className="profile-name-edit">
                <input
                  id="profile-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={20}
                />
                <button type="button" onClick={handleNameSave}>
                  저장
                </button>
              </div>

              <div className="profile-menu-divider" />

              <div className="profile-setting-section">
                <div className="profile-menu-title">비밀번호 변경</div>

                <input
                  className="password-input"
                  type="password"
                  placeholder="현재 비밀번호"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />

                <input
                  className="password-input"
                  type="password"
                  placeholder="새 비밀번호"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />

                <input
                  className="password-input"
                  type="password"
                  placeholder="새 비밀번호 확인"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <p
                  style={{
                    fontSize: '11.5px',
                    color: '#64748b',
                    lineHeight: '1.5',
                    margin: '0 0 8px',
                  }}
                >
                  8자 이상, 영문·숫자·특수문자를 각각 포함해야 합니다.
                </p>

                <button
                  type="button"
                  className="password-save-btn"
                  onClick={handlePasswordChange}
                >
                  비밀번호 변경하기
                </button>
              </div>

              <div className="profile-menu-divider" />

              <button
                type="button"
                className="profile-menu-action"
                onClick={handleAddAccount}
              >
                다른 계정 추가
              </button>

              <button
                type="button"
                className="profile-menu-action logout-action"
                onClick={handleLogout}
              >
                로그아웃
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Content Wrapper */}
      <div className="home-body">
        {mobileMenuOpen && (
          <div
            className="sidebar-backdrop"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="quick-filters">
            <div className="sidebar-group-title">필터</div>
            <button
              className={isFavoriteOnly ? 'active' : ''}
              onClick={() => {
                setIsFavoriteOnly(!isFavoriteOnly);
                setMobileMenuOpen(false);
              }}
            >
              ★ 즐겨찾기
            </button>

            <button
              className={isRecentOnly ? 'active' : ''}
              onClick={() => {
                setIsRecentOnly(!isRecentOnly);
                setMobileMenuOpen(false);
              }}
            >
              🕒 최근 저장순
            </button>
          </div>

          <div className="category-section">
            <div className="sidebar-group-title">카테고리</div>

            {['전체', '개발', '취미', '기타'].map((cat) => (
              <button
                key={cat}
                className={selectedCategory === cat ? 'active' : ''}
                onClick={() => {
                  setSelectedCategory(cat);
                  setMobileMenuOpen(false);
                }}
              >
                📁 {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Section */}
        <main className="main-content">
          {/* Selected Tag Chips */}
          <div className="toolbar-top">
            <div className="filter-chips">
              <span className="chip">
                카테고리: {selectedCategory}
                {selectedCategory !== '전체' && (
                  <b onClick={() => setSelectedCategory('전체')}>×</b>
                )}
              </span>

              {isFavoriteOnly && (
                <span className="chip">
                  즐겨찾기
                  <b onClick={() => setIsFavoriteOnly(false)}>×</b>
                </span>
              )}

              {isRecentOnly && (
                <span className="chip">
                  최근 저장순
                  <b onClick={() => setIsRecentOnly(false)}>×</b>
                </span>
              )}
            </div>

            <div className="link-count">총 {filtered.length}개의 링크</div>
          </div>

          {/* Cards Grid */}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>조건에 맞는 저장된 링크가 없습니다.</p>
            </div>
          ) : (
            <div className="cards-grid">
              {filtered.map((link) => {
                const href = formatUrl(link.url);
                return (
                  <div key={link.id} className="link-card">
                    <div>
                      <div className="card-top">
                        <span className="category-badge">
                          {link.category || '기타'}
                        </span>
                        <button
                          type="button"
                          className={`star-btn ${link.isFavorite ? 'fav' : ''}`}
                          onClick={() => toggleFavorite(link.id)}
                          title="즐겨찾기"
                        >
                          ★
                        </button>
                      </div>

                      <h3 title={link.title}>{link.title}</h3>
                      {link.siteName && (
                        <div className="site-name">{link.siteName}</div>
                      )}

                      <p className="desc">{link.desc || '메모가 없습니다.'}</p>

                      {link.tags && link.tags.length > 0 && (
                        <div className="tags">
                          {link.tags.map((tag, idx) => (
                            <span key={idx} className="tag-pill">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="url-box">
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="url-link"
                          title={href}
                        >
                          🔗 {link.url}
                        </a>
                        <button
                          type="button"
                          className={`copy-btn ${
                            copiedId === link.id ? 'copied' : ''
                          }`}
                          onClick={() => handleCopyUrl(link.id, link.url)}
                        >
                          {copiedId === link.id ? '복사됨!' : '복사'}
                        </button>
                      </div>

                      <div className="card-actions">
                        <button
                          type="button"
                          onClick={() =>
                            navigate('/update', {
                              state: { link },
                            })
                          }
                        >
                          수정
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => handleDelete(link.id)}
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Add Link Button */}
          <button
            type="button"
            className="add-link-btn"
            onClick={() => navigate('/save')}
          >
            + 링크 저장하기
          </button>
        </main>
      </div>
    </div>
  );
}
