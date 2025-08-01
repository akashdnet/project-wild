// src/server/features/event/event.actions.ts
'use server';

import {
  fetchVenueService,
  createVenueService,
  updateVenueService,
  deleteVenueService,
  searchVenueService,
  getVenueByIdService

} from "./venue.service";

import {IVenue} from "./venue.interface";

export async function fetchVenues() {
  return await fetchVenueService();
}

export async function createVenue(data: IVenue) {
  return await createVenueService(data);
}

export async function updateVenue(id: string, data: IVenue) {
  return await updateVenueService(id, data);
}

export async function deleteVenue(id: string) {
  return await deleteVenueService(id);
}





/**
 * Server action to search events by query.
 */
export async function searchVenueAction(query: string) {
  // console.log(`[Server Action] Searching for query: "${query}"`);
  return await searchVenueService(query);
}

/**
 * Server action to get event by ID.
 */
export async function getVenueByIdAction(id: string) {
  return await getVenueByIdService(id);
}

