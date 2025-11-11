import { NextRequest, NextResponse } from 'next/server';
import { readPhotos, addPhoto } from '@/lib/db';
import { verifyToken, getAuthHeader } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';
import type { Photo } from '@/types';

// GET /api/photos - 모든 사진 조회 (공개)
export async function GET() {
  try {
    const photos = readPhotos();
    return NextResponse.json(photos, { status: 200 });
  } catch (error) {
    console.error('Get photos error:', error);
    return NextResponse.json(
      { message: '사진 목록을 불러올 수 없습니다.' },
      { status: 500 }
    );
  }
}

// POST /api/photos - 사진 업로드 (인증 필요)
export async function POST(request: NextRequest) {
  try {
    // 인증 확인
    const token = getAuthHeader(request);
    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { message: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('photo') as File;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const category = formData.get('category') as Photo['category'];

    if (!file) {
      return NextResponse.json(
        { message: '이미지 파일이 필요합니다.' },
        { status: 400 }
      );
    }

    // 파일 저장
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // uploads 폴더 생성
    const uploadsDir = path.join(process.cwd(), 'uploads');
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }

    // 고유한 파일명 생성
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.name);
    const filename = uniqueSuffix + ext;
    const filepath = path.join(uploadsDir, filename);

    await writeFile(filepath, buffer);

    // DB에 사진 정보 저장
    const newPhoto = addPhoto({
      title,
      description: description || '',
      category,
      imageUrl: `/uploads/${filename}`,
      filename
    });

    return NextResponse.json(newPhoto, { status: 201 });
  } catch (error) {
    console.error('Upload photo error:', error);
    return NextResponse.json(
      { message: '사진 업로드에 실패했습니다.' },
      { status: 500 }
    );
  }
}
