// src/server/features/event/event.actions.ts
'use server';

import {
  fetchEventsService,
  createEventService,
  updateEventService,
  deleteEventService,
  searchEventsService,
  getEventByIdService

} from "./event.service";

import { IEvent } from "./event.interface";

export async function fetchEvents() {
  return await fetchEventsService();
}

export async function createEvent(data: Partial<IEvent>) {
  return await createEventService(data);
}

export async function updateEvent(id: string, data: IEvent) {
  return await updateEventService(id, data);
}

export async function deleteEvent(id: string) {
  return await deleteEventService(id);
}





/**
 * Server action to search events by query.
 */
export async function searchEventsAction(query: string) {
  // console.log(`[Server Action] Searching for query: "${query}"`);
  return await searchEventsService(query);
}

/**
 * Server action to get event by ID.
 */
export async function getEventByIdAction(id: string) {
  return await getEventByIdService(id);
}

