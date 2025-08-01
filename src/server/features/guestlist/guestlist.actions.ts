// src/server/features/event/event.actions.ts
'use server';

import {
  fetchGuestlistService,
  createGuestlistService,
  updateGuestlistService,
  deleteGuestlistService,
  searchGuestlistService,
  getGuestlistByIdService,
  getGroupedGuestlistsByEventService,

} from "./guestlist.service";

import { IGuestlist } from "./guestlist.interface";

export async function fetchGuestlist() {
  return await fetchGuestlistService();
}

export async function getGroupedGuestlistsByEvent() {
  return await getGroupedGuestlistsByEventService();
}

export async function createGuestlist(data: IGuestlist) {
  return await createGuestlistService(data);
}

export async function updateGuestlist(id: string, data: IGuestlist) {
  return await updateGuestlistService(id, data);
}

export async function deleteGuestlist(id: string) {
  return await deleteGuestlistService(id);
}





/**
 * Server action to search events by query.
 */
export async function searchGuestlistAction(query: string) {
  // console.log(`[Server Action] Searching for query: "${query}"`);
  return await searchGuestlistService(query);
}

/**
 * Server action to get event by ID.
 */
export async function getGuestlistByIdAction(id: string) {
  return await getGuestlistByIdService(id);
}
