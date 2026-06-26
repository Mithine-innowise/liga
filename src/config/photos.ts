const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const PHOTO_CONFIG = {
  albumId: Number(1),
  pageSize: Number(12),
  apiBaseUrl: API_BASE_URL,
  thumbnailSize: { width: 150, height: 150 },
  fullSize: { width: 600, height: 400 },
  imageProviderBaseUrl: "https://picsum.photos/seed",
} as const;

export function getAlbumPhotosUrl(): string {
  const { apiBaseUrl, albumId } = PHOTO_CONFIG;
  return `${apiBaseUrl}/albums/${albumId}/photos`;
}
