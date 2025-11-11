import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '유창근 - sajindosa | 사진작가 포트폴리오',
  description: 'sajindosa 사진작가 유창근의 포트폴리오 사이트. 인물, 풍경, 스트리트, 필름 사진 작품',
  keywords: ['사진작가', '포트폴리오', 'sajindosa', '유창근', '사진', '필름', '인물사진'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
