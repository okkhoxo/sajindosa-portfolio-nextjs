import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // uploads 폴더 파일 서빙
  if (request.nextUrl.pathname.startsWith('/uploads/')) {
    // 파일이 존재하는지 확인하고 서빙
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/uploads/:path*',
};
