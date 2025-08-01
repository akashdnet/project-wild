// src/server/features/event/event.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { IEvent } from "./event.interface";

const isValidObjectId = (id: string | undefined): boolean =>
  /^[0-9a-fA-F]{24}$/.test(id || "");

/**
 *
 * Fetch all events from database.
 *
 */
export async function fetchEventsService() {
  try {
    return await prisma.event.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error: any) {
    console.error("fetchEventsService error:", error);
    throw new Error("Failed to fetch events: " + error.message);
  }
}

/**
 *
 * Create a new event with validated data.
 *
 */

async function generateSlug(title: string): Promise<string> {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const date = `${yyyy}-${mm}-${dd}`;

  const randLength = Math.floor(Math.random() * 3) + 3; // length: 3 to 5
  const randomStr = Math.random()
    .toString(36)
    .substring(2, 2 + randLength);

  return `${slug}-${date}-${randomStr}`;
}

export async function createEventService(data: Partial<IEvent>) {
  // Ensure a valid slug is generated from the event name
  const slug = data.name ? await generateSlug(data.name) : null;

  // Build event data in accordance with your Prisma model
  const eventData = {
    name: data.name,
    slug: slug,
    recommend: data.recommend ?? false, // Default to false if recommend is undefined
    startDate: data.startDate ? new Date(data.startDate).toISOString() : null, // Convert startDate to ISO string if exists
    startTime: data.startTime ?? "", // Default to empty string if startTime is undefined
    mainImage: data.mainImage ?? "", // Default to empty string if no image is provided
    imageZapierLink: data.imageZapierLink ?? "", // Default to empty string
    bali: data.bali ?? false, // Default to false if no value is provided
    neighborhood: data.neighborhood ?? "", // Default to empty string
    lineUp: data.lineUp ?? [], // Default to an empty array if no lineup is provided
    genres: data.genres ?? [], // Default to an empty array if no genres are provided
    details: data.details ?? "", // Default to empty string
    minAge: data.minAge ? parseInt(data.minAge.toString()) : null, // Ensure minAge is parsed as an integer
    cost: data.cost ? parseFloat(data.cost.toString()) : null, // Ensure cost is parsed as a float
    promoterMail: data.promoterMail ?? "", // Default to empty string
    websiteUrl: data.websiteUrl ?? "", // Default to empty string
    ticketLink: data.ticketLink ?? "", // Default to empty string
    videoLink: data.videoLink ?? "", // Default to empty string
    recurring: data.recurring ?? "", // Default to empty string
    currency: data.currency ?? "", // Default to empty string
    eventsMap: data.eventsMap ?? "", // Default to empty string
    catchVenues: data.catchVenues ?? [], // Default to an empty array
    socialFbLink: data.socialFbLink ?? "", // Default to empty string
    socialTwLink: data.socialTwLink ?? "", // Default to empty string
    socialWtLink: data.socialWtLink ?? "", // Default to empty string
    socialOtherLink: data.socialOtherLink ?? "", // Default to empty string
    meta: data.meta ?? "", // Default to empty string
    guestlist: data.guestlist ?? false, // Default to false if not provided
    cityId: isValidObjectId(data.cityId) ? data.cityId : null, // cityId খালি বা অবৈধ হলে null সেট করবে
    venueId: isValidObjectId(data.venueId) ? data.venueId : null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  try {
    // Create the event using Prisma's `create` method
    return await prisma.event.create({
      data: eventData,
    });
  } catch (error: any) {
    console.log("createEventService error:", error);
    throw new Error("Failed to create event: " + error.message);
  }
}

/**
 *
 * Update an existing event by ID.
 *
 */
export async function updateEventService(id: string, data: IEvent) {
  const eventData = {
    name: data.name,
    slug: data.slug,
    recommend: data.recommend ?? false, // Default to false if recommend is undefined
    startDate: data.startDate ? new Date(data.startDate).toISOString() : null, // Convert startDate to ISO string if exists
    startTime: data.startTime ?? "", // Default to empty string if startTime is undefined
    mainImage: data.mainImage ?? "", // Default to empty string if no image is provided
    imageZapierLink: data.imageZapierLink ?? "", // Default to empty string
    bali: data.bali ?? false, // Default to false if no value is provided
    neighborhood: data.neighborhood ?? "", // Default to empty string
    lineUp: data.lineUp ?? [], // Default to an empty array if no lineup is provided
    genres: data.genres ?? [], // Default to an empty array if no genres are provided
    details: data.details ?? "", // Default to empty string
    minAge: data.minAge ? parseInt(data.minAge.toString()) : null, // Ensure minAge is parsed as an integer
    cost: data.cost ? parseFloat(data.cost.toString()) : null, // Ensure cost is parsed as a float
    promoterMail: data.promoterMail ?? "", // Default to empty string
    websiteUrl: data.websiteUrl ?? "", // Default to empty string
    ticketLink: data.ticketLink ?? "", // Default to empty string
    videoLink: data.videoLink ?? "", // Default to empty string
    recurring: data.recurring ?? "", // Default to empty string
    currency: data.currency ?? "", // Default to empty string
    eventsMap: data.eventsMap ?? "", // Default to empty string
    catchVenues: data.catchVenues ?? [], // Default to an empty array
    socialFbLink: data.socialFbLink ?? "", // Default to empty string
    socialTwLink: data.socialTwLink ?? "", // Default to empty string
    socialWtLink: data.socialWtLink ?? "", // Default to empty string
    socialOtherLink: data.socialOtherLink ?? "", // Default to empty string
    meta: data.meta ?? "", // Default to empty string
    guestlist: data.guestlist ?? false, // Default to false if not provided
    cityId: isValidObjectId(data.cityId) ? data.cityId : null, // cityId খালি বা অবৈধ হলে null সেট করবে
    venueId: isValidObjectId(data.venueId) ? data.venueId : null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  try {
    return await prisma.event.update({
      where: { id },
      data: {
        ...eventData,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        minAge: data.minAge ? parseInt(data.minAge as any) : undefined,
        cost: data.cost ? parseFloat(data.cost as any) : undefined,
      },
    });
  } catch (error: any) {
    console.error("updateEventService error:", error);
    throw new Error("Failed to update event: " + error.message);
  }
}

/**
 *
 * Delete an event by ID.
 *
 */
export async function deleteEventService(id: string) {
  try {
    await prisma.event.delete({ where: { id } });
    return { success: true };
  } catch (error: any) {
    console.error("deleteEventService error:", error);
    throw new Error("Failed to delete event: " + error.message);
  }
}

/**
 *
 * Search events based on query string (partial match, case insensitive).
 *
 */
export async function searchEventsService(query: string): Promise<IEvent[]> {
  if (!query) return [];

  try {
    const events = await prisma.event.findMany({
      where: {
        name: {
          contains: query,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        name: true,
        mainImage: true,
      },
      take: 10,
    });

    return events;
  } catch (error: any) {
    console.error("searchEventsService Error:", error);
    return [];
  }
}

/**
 *
 * Get a single event by ID (minimal info).
 *
 */
export async function getEventByIdService(id: string): Promise<IEvent | null> {
  if (!id) return null;

  try {
    return await prisma.event.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        mainImage: true,
      },
    });
  } catch (error: any) {
    console.error("getEventByIdService Error:", error);
    return null;
  }
}
