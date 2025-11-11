# 유창근 (sajindosa) 포트폴리오 - Next.js 14

사진작가 유창근(sajindosa)의 포트폴리오 웹사이트입니다. Next.js 14 App Router로 완전히 새롭게 마이그레이션되었습니다.

## 주요 기능

- ✅ **Next.js 14 App Router** - 최신 Next.js 아키텍처
- ✅ **Server-Side Rendering (SSR)** - 향상된 SEO 및 성능
- ✅ **TypeScript** - 타입 안정성
- ✅ **Firebase Integration** - Firebase Storage 및 Firestore 지원
- ✅ **Gemini AI 이미지 생성** - Google Gemini API를 통한 AI 이미지 생성
- ✅ **사진 관리 시스템** - 업로드, 수정, 삭제 기능
- ✅ **JWT 인증** - 관리자 로그인 보안
- ✅ **반응형 디자인** - 모든 디바이스 지원
- ✅ **빈티지 감성 디자인** - Playfair Display & Noto Serif KR 폰트

## 기술 스택

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS Modules
- Framer Motion

### Backend
- Next.js API Routes
- JWT Authentication
- File Upload (Local Storage)
- Firebase (Storage & Firestore)

### AI & External Services
- Google Gemini AI (이미지 생성)
- Firebase (파일 스토리지)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 프로젝트 루트에 생성하고 다음 환경 변수를 설정하세요:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# JWT Secret
JWT_SECRET=your_secret_key

# Admin Credentials
ADMIN_USERNAME=sajindosa
ADMIN_PASSWORD=admin1234
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어보세요.

### 4. 프로덕션 빌드

```bash
npm run build
npm run start
```

## 프로젝트 구조

```
sajindosa-portfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── admin/        # 관리자 인증
│   │   │   ├── photos/       # 사진 CRUD
│   │   │   └── generate-image/ # Gemini AI
│   │   ├── admin/            # 관리자 페이지
│   │   │   ├── login/       # 로그인
│   │   │   └── dashboard/   # 대시보드
│   │   ├── uploads/          # 이미지 서빙
│   │   ├── layout.tsx        # Root Layout
│   │   ├── page.tsx          # 메인 페이지
│   │   └── globals.css       # 글로벌 스타일
│   ├── components/            # React 컴포넌트
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Portfolio.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── lib/                   # 유틸리티 함수
│   │   ├── firebase.ts       # Firebase 설정
│   │   ├── auth.ts           # JWT 인증
│   │   └── db.ts             # 데이터베이스 함수
│   └── types/                 # TypeScript 타입
│       └── index.ts
├── uploads/                   # 업로드된 이미지
├── public/                    # 정적 파일
├── .env.local                # 환경 변수
├── next.config.js            # Next.js 설정
├── tsconfig.json             # TypeScript 설정
└── package.json
```

## API 엔드포인트

### 공개 API

- `GET /api/photos` - 모든 사진 조회
- `GET /api/photos/:id` - 특정 사진 조회

### 인증 API

- `POST /api/admin/login` - 관리자 로그인

### 관리자 API (JWT 토큰 필요)

- `POST /api/photos` - 사진 업로드
- `PUT /api/photos/:id` - 사진 정보 수정
- `DELETE /api/photos/:id` - 사진 삭제

### AI API

- `POST /api/generate-image` - Gemini AI로 이미지 생성

## 페이지

### 메인 페이지 (`/`)
- Hero 섹션
- 포트폴리오 갤러리 (필터링 기능)
- About 섹션
- Contact 섹션

### 관리자 로그인 (`/admin/login`)
- JWT 기반 인증
- 기본 계정: `sajindosa` / `admin1234`

### 관리자 대시보드 (`/admin/dashboard`)
- 사진 업로드
- 사진 목록 및 관리
- 사진 정보 수정
- 사진 삭제

## 마이그레이션 정보

이 프로젝트는 Express.js에서 Next.js 14로 완전히 마이그레이션되었습니다.

### 주요 변경사항

1. **Express → Next.js API Routes**
   - 모든 Express 라우트가 Next.js API Routes로 변환

2. **정적 HTML → React 컴포넌트**
   - 모든 HTML 파일이 React/TypeScript 컴포넌트로 변환
   - CSS가 CSS Modules로 변환

3. **클라이언트 사이드 JS → Next.js**
   - fetch API를 사용한 서버 통신
   - React Hooks로 상태 관리

4. **파일 업로드**
   - Multer → Next.js FormData 처리

### 기존 데이터 호환성

- `photos-data.json` - 그대로 사용 가능
- `uploads/` 폴더 - 기존 이미지 파일 유지
- API 응답 포맷 - 동일하게 유지

## 배포

### Vercel 배포 (권장)

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### 환경 변수 설정
Vercel 대시보드에서 환경 변수를 설정하세요.

## 트러블슈팅

### 이미지가 로드되지 않는 경우
- `uploads/` 폴더가 존재하는지 확인
- 파일 권한 확인
- API route `/uploads/[filename]`이 정상 작동하는지 확인

### 로그인이 안 되는 경우
- `.env.local`의 `ADMIN_USERNAME`과 `ADMIN_PASSWORD` 확인
- `JWT_SECRET` 설정 확인
- 브라우저 콘솔에서 에러 메시지 확인

### Gemini AI가 작동하지 않는 경우
- `GEMINI_API_KEY`가 올바르게 설정되었는지 확인
- API 키 권한 확인

## 라이선스

© 2024 유창근 (sajindosa). All rights reserved.

## 문의

- Email: sajindosa@example.com
- Instagram: @sajindosa
