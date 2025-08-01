'use server';

import { IAd } from "./ads.interface";
import { createAdService, deleteAdService, getAllAds, updateAdService } from "./ads.service";




export async function fetchAd() {
  return await getAllAds();
}

export async function createAd(data: IAd, file?: File) {
  return await createAdService(data, file);
}

export async function updateAd(position: number, data: IAd, file?: File) {
  return await updateAdService(position, data, file);
}

export async function deleteAd(position: number) {
  return await deleteAdService(position);
}
