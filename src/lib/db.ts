import fs from 'fs';
import path from 'path';
import type { Photo } from '@/types';

const dataFile = path.join(process.cwd(), 'photos-data.json');

export function initializeData(): void {
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
  }
}

export function readPhotos(): Photo[] {
  initializeData();
  const data = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(data);
}

export function writePhotos(photos: Photo[]): void {
  fs.writeFileSync(dataFile, JSON.stringify(photos, null, 2));
}

export function getPhotoById(id: number): Photo | null {
  const photos = readPhotos();
  return photos.find(p => p.id === id) || null;
}

export function addPhoto(photo: Omit<Photo, 'id' | 'timestamp'>): Photo {
  const photos = readPhotos();
  const newPhoto: Photo = {
    ...photo,
    id: Date.now(),
    timestamp: new Date().toISOString()
  };
  photos.push(newPhoto);
  writePhotos(photos);
  return newPhoto;
}

export function updatePhoto(id: number, updates: Partial<Photo>): Photo | null {
  const photos = readPhotos();
  const index = photos.findIndex(p => p.id === id);

  if (index === -1) return null;

  photos[index] = {
    ...photos[index],
    ...updates,
    id: photos[index].id,
    timestamp: photos[index].timestamp,
    updatedAt: new Date().toISOString()
  };

  writePhotos(photos);
  return photos[index];
}

export function deletePhoto(id: number): boolean {
  const photos = readPhotos();
  const index = photos.findIndex(p => p.id === id);

  if (index === -1) return false;

  photos.splice(index, 1);
  writePhotos(photos);
  return true;
}
