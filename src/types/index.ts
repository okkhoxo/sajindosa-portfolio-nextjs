export interface Photo {
  id: number;
  title: string;
  description: string;
  category: 'portrait' | 'landscape' | 'street' | 'film';
  imageUrl: string;
  filename: string;
  timestamp: string;
  updatedAt?: string;
}

export interface AdminLoginRequest {
  username: string;
  password: string;
}

export interface AdminLoginResponse {
  token: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface GenerateImageRequest {
  prompt: string;
  style?: 'vintage' | 'artistic' | 'minimal' | 'cinematic' | 'dreamy';
}

export interface GenerateImageResponse {
  success: boolean;
  image?: string;
  mimeType?: string;
  message?: string;
  text?: string;
}
