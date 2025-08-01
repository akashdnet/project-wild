// src/server/features/gallery/gallery.interface.ts

export interface IGallery {
  id?: string;
  title: string;
  slug: string;
  featureImage: string;
  images: string[];
  createdAt?: Date;
  updatedAt?: Date;
}
