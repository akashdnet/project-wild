// src/server/features/event/event.actions.ts
'use server';

import {
  fetchHSectionService,
  createHSectionService,
  updateHSectionService,
  deleteHSectionService,
  searchHSectionService,
  getHSectionByIdService

} from "./herosection.service";


export async function fetchHSection() {
  return await fetchHSectionService();
}

export async function createHSection(data:any) {
  return await createHSectionService(data);
}

export async function updateHSection(id: string, data: any) {
  return await updateHSectionService(id, data);
}

export async function deleteHSection(id: string) {
  return await deleteHSectionService(id);
}





/**
 * Server action to search events by query.
 */
export async function searchHSection(query: string) {
  // console.log(`[Server Action] Searching for query: "${query}"`);
  return await searchHSectionService(query);
}

/**
 * Server action to get event by ID.
 */
export async function getHSectionById(id: string) {
  return await getHSectionByIdService(id);
}

