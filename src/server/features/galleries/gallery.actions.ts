// src/server/features/gallery/gallery.actions.ts
'use server';

import {
  fetchGalleriesService,
  createGalleryService,
  updateGalleryService,
  deleteGalleryService,
} from "./gallery.service";

import { IGallery } from "./gallery.interface";

export async function fetchGalleries() {
  return await fetchGalleriesService();
}

export async function createGallery(data: IGallery) {
  return await createGalleryService(data);
}

export async function updateGallery(slug: string, data: IGallery) {
  return await updateGalleryService(slug, data);
}

export async function deleteGallery(slug: string) {
  return await deleteGalleryService(slug);
}
