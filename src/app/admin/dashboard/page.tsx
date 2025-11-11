'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Photo } from '@/types';
import styles from './page.module.css';

export default function AdminDashboard() {
  const router = useRouter();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Photo['category']>('portrait');
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchPhotos();
  }, [router]);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('/api/photos');
      const data = await response.json();
      setPhotos(data);
    } catch (error) {
      console.error('Failed to fetch photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoFile) {
      alert('사진을 선택해주세요.');
      return;
    }

    setUploading(true);
    const token = localStorage.getItem('adminToken');

    try {
      const formData = new FormData();
      formData.append('photo', photoFile);
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);

      const response = await fetch('/api/photos', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        alert('사진이 업로드되었습니다.');
        setTitle('');
        setDescription('');
        setCategory('portrait');
        setPhotoFile(null);
        fetchPhotos();
      } else {
        const data = await response.json();
        alert(data.message || '업로드에 실패했습니다.');
      }
    } catch (error) {
      alert('업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(`/api/photos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        alert('사진이 삭제되었습니다.');
        fetchPhotos();
      } else {
        alert('삭제에 실패했습니다.');
      }
    } catch (error) {
      alert('삭제 중 오류가 발생했습니다.');
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhoto) return;

    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(`/api/photos/${editingPhoto.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editingPhoto.title,
          description: editingPhoto.description,
          category: editingPhoto.category,
        }),
      });

      if (response.ok) {
        alert('사진 정보가 수정되었습니다.');
        setEditingPhoto(null);
        fetchPhotos();
      } else {
        alert('수정에 실패했습니다.');
      }
    } catch (error) {
      alert('수정 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>sajindosa 관리자</h1>
          <div className={styles.headerActions}>
            <a href="/" className={styles.viewSiteBtn}>사이트 보기</a>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <section className={styles.uploadSection}>
            <h2 className={styles.sectionTitle}>사진 업로드</h2>
            <form onSubmit={handleUpload} className={styles.uploadForm}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>제목</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={styles.input}
                    required
                    disabled={uploading}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>카테고리</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Photo['category'])}
                    className={styles.select}
                    disabled={uploading}
                  >
                    <option value="portrait">인물</option>
                    <option value="landscape">풍경</option>
                    <option value="street">스트리트</option>
                    <option value="film">필름</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>설명</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={styles.textarea}
                  rows={3}
                  disabled={uploading}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>사진 파일</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  className={styles.fileInput}
                  required
                  disabled={uploading}
                />
              </div>

              <button
                type="submit"
                className={styles.uploadBtn}
                disabled={uploading}
              >
                {uploading ? '업로드 중...' : '사진 업로드'}
              </button>
            </form>
          </section>

          <section className={styles.photosSection}>
            <h2 className={styles.sectionTitle}>사진 목록 ({photos.length})</h2>

            {loading ? (
              <div className={styles.loading}>로딩 중...</div>
            ) : photos.length === 0 ? (
              <div className={styles.noPhotos}>아직 사진이 없습니다.</div>
            ) : (
              <div className={styles.photoGrid}>
                {photos.map((photo) => (
                  <div key={photo.id} className={styles.photoCard}>
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className={styles.photoImage}
                    />
                    <div className={styles.photoInfo}>
                      <h3 className={styles.photoTitle}>{photo.title}</h3>
                      <p className={styles.photoCategory}>{photo.category}</p>
                      <p className={styles.photoDescription}>{photo.description}</p>
                      <div className={styles.photoActions}>
                        <button
                          onClick={() => setEditingPhoto(photo)}
                          className={styles.editBtn}
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDelete(photo.id)}
                          className={styles.deleteBtn}
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Edit Modal */}
      {editingPhoto && (
        <div className={styles.modal} onClick={() => setEditingPhoto(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>사진 정보 수정</h2>
            <form onSubmit={handleEdit} className={styles.editForm}>
              <div className={styles.formGroup}>
                <label className={styles.label}>제목</label>
                <input
                  type="text"
                  value={editingPhoto.title}
                  onChange={(e) =>
                    setEditingPhoto({ ...editingPhoto, title: e.target.value })
                  }
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>카테고리</label>
                <select
                  value={editingPhoto.category}
                  onChange={(e) =>
                    setEditingPhoto({
                      ...editingPhoto,
                      category: e.target.value as Photo['category'],
                    })
                  }
                  className={styles.select}
                >
                  <option value="portrait">인물</option>
                  <option value="landscape">풍경</option>
                  <option value="street">스트리트</option>
                  <option value="film">필름</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>설명</label>
                <textarea
                  value={editingPhoto.description}
                  onChange={(e) =>
                    setEditingPhoto({
                      ...editingPhoto,
                      description: e.target.value,
                    })
                  }
                  className={styles.textarea}
                  rows={3}
                />
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.saveBtn}>
                  저장
                </button>
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  className={styles.cancelBtn}
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
