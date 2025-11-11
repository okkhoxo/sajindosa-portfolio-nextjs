import { NextRequest, NextResponse } from 'next/server';
import { getPhotoById, updatePhoto, deletePhoto } from '@/lib/db';
import { verifyToken, getAuthHeader } from '@/lib/auth';
import { unlink } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';

// GET /api/photos/[id] - 사진 상세 조회 (공개)
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const photo = getPhotoById(id);

    if (!photo) {
      return NextResponse.json(
        { message: '사진을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    return NextResponse.json(photo, { status: 200 });
  } catch (error) {
    console.error('Get photo error:', error);
    return NextResponse.json(
      { message: '사진을 불러올 수 없습니다.' },
      { status: 500 }
    );
  }
}

// PUT /api/photos/[id] - 사진 수정 (인증 필요)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 인증 확인
    const token = getAuthHeader(request);
    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { message: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const id = parseInt(params.id);
    const body = await request.json();

    const updatedPhoto = updatePhoto(id, body);

    if (!updatedPhoto) {
      return NextResponse.json(
        { message: '사진을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedPhoto, { status: 200 });
  } catch (error) {
    console.error('Update photo error:', error);
    return NextResponse.json(
      { message: '사진 수정에 실패했습니다.' },
      { status: 500 }
    );
  }
}

// DELETE /api/photos/[id] - 사진 삭제 (인증 필요)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 인증 확인
    const token = getAuthHeader(request);
    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { message: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const id = parseInt(params.id);
    const photo = getPhotoById(id);

    if (!photo) {
      return NextResponse.json(
        { message: '사진을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    // 파일 삭제
    if (photo.filename) {
      const filepath = path.join(process.cwd(), 'uploads', photo.filename);
      if (existsSync(filepath)) {
        await unlink(filepath);
      }
    }

    deletePhoto(id);

    return NextResponse.json(
      { message: '사진이 삭제되었습니다.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete photo error:', error);
    return NextResponse.json(
      { message: '사진 삭제에 실패했습니다.' },
      { status: 500 }
    );
  }
}
