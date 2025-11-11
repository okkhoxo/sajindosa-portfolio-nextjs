import { NextRequest, NextResponse } from 'next/server';
import { generateToken } from '@/lib/auth';
import type { AdminLoginRequest, AdminLoginResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: AdminLoginRequest = await request.json();
    const { username, password } = body;

    // 환경 변수에서 관리자 credentials 가져오기
    const adminUsername = process.env.ADMIN_USERNAME || 'sajindosa';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234';

    // 간단한 비교 (실제 환경에서는 bcrypt 사용)
    if (username === adminUsername && password === adminPassword) {
      const token = generateToken(username);

      const response: AdminLoginResponse = {
        token,
        message: '로그인 성공'
      };

      return NextResponse.json(response, { status: 200 });
    } else {
      return NextResponse.json(
        { message: '사용자 이름 또는 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: '로그인 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
