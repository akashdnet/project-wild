// src/server/features/event/event.actions.ts
'use server';

import {
  fetchCitiesService,
  createCitiesService,
  updateCitiesService,
  deleteCitiesService,
  searchCitiesService,
  getCitiesByIdService

} from "./cities.service";

import { ICities } from "./cities.interface";

export async function fetchCities() {
  return await fetchCitiesService();
}

export async function createCities(data: ICities) {
  return await createCitiesService(data);
}

export async function updateCities(id: string, data: ICities) {
  return await updateCitiesService(id, data);
}

export async function deleteCities(id: string) {
  return await deleteCitiesService(id);
}





/**
 * Server action to search events by query.
 */
export async function searchCitiesAction(query: string) {
  // console.log(`[Server Action] Searching for query: "${query}"`);
  return await searchCitiesService(query);
}

/**
 * Server action to get event by ID.
 */
export async function getCitiesByIdAction(id: string) {
  return await getCitiesByIdService(id);
}

