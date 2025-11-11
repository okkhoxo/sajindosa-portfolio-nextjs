import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import type { GenerateImageRequest, GenerateImageResponse } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: GenerateImageRequest = await request.json();
    const { prompt, style } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured' },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    // 스타일에 따른 프롬프트 보강
    const stylePrompts: Record<string, string> = {
      vintage: 'A vintage film photography style with grain, muted colors, and nostalgic warm tones. ',
      artistic: 'An artistic oil painting style with bold brushstrokes and impressionistic colors. ',
      minimal: 'A minimalist black and white photography with clean composition and strong contrast. ',
      cinematic: 'A cinematic movie still with dramatic lighting, depth of field, and film grain. ',
      dreamy: 'A dreamy ethereal style with soft focus, pastel colors, and magical atmosphere. '
    };

    const stylePrefix = style && stylePrompts[style] ? stylePrompts[style] : '';
    const fullPrompt = stylePrefix + prompt + '. High quality, professional photography, detailed, 8K resolution.';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: fullPrompt,
    });

    // 이미지 데이터 추출
    const responseData = response as any;
    if (responseData.parts) {
      for (const part of responseData.parts) {
        if (part.inlineData) {
          const imageData = part.inlineData.data;
          const result: GenerateImageResponse = {
            success: true,
            image: imageData,
            mimeType: part.inlineData.mimeType
          };
          return NextResponse.json(result, { status: 200 });
        }
      }
    }

    // 텍스트 응답만 있는 경우
    const result: GenerateImageResponse = {
      success: false,
      message: 'No image generated',
      text: responseData.parts?.[0]?.text || 'No response'
    };

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      {
        error: 'Failed to generate image',
        details: error.message
      },
      { status: 500 }
    );
  }
}

// OPTIONS 메서드 추가 (CORS)
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
