// src/server/features/event/event.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { IVenue } from "./venue.interface";




/**
 * 
 * Fetch all cities from database.
 * 
 */
export async function fetchVenueService() {
  
  try {
    return await prisma.venue.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error: any) {
    console.error("fetchVenueService error:", error);
    throw new Error("Failed to fetch venue: " + error.message);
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
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const date = `${yyyy}-${mm}-${dd}`;

  const randLength = Math.floor(Math.random() * 3) + 3; // length: 3 to 5
  const randomStr = Math.random().toString(36).substring(2, 2 + randLength);

  return `${slug}-${date}-${randomStr}`;
}


export async function createVenueService(data: IVenue) {
  const slug = await generateSlug(data.name)
    const venueData = {
    name: data.name,
    slug: slug,
    location: data.location ?? '',
    venueMail: data.venueMail ?? '',
    date: data.date ? new Date(data.date).toISOString() : null,
    time: data.time ?? '',
    details: data.details ?? '',
    summary: data.summary ?? '',
    eventAdmin: data.eventAdmin ?? '',
    promoterLink: data.promoterLink ?? '',
    minAge: data.minAge ?? '',
    cost: data.cost ?? '',
    mainImage: data.mainImage ?? '',
    video: data.video ?? '',
    promoterMail: data.promoterMail ?? '',
    facebookLink: data.facebookLink ?? '',
    twitterLink: data.twitterLink ?? '',
    whatsappLink: data.whatsappLink ?? '',
    venuesMap: data.venuesMap ?? '',
    catchEvents: data.catchEvents ?? [],
    meta: data.meta ?? '',
    createdAt: new Date(),
    updatedAt: new Date(),
    // Only include `catchEvents` if provided, otherwise leave it out
  };
  try {
    return await prisma.venue.create({
      data: {
        ...venueData
      },
    });
  } catch (error: any) {
    console.log("createVenueService error:", error);
    throw new Error("Failed to create venue: " + error.message);
  }
}





/**
 * 
 * Update an existing event by ID.
 * 
 */
export async function updateVenueService(id: string, data: IVenue) {
  try {
    return await prisma.venue.update({
      where: { id },
      data: {
        ...data
      },
    });
  } catch (error: any) {
    console.error("update Venue Service error:", error);
    throw new Error("Failed to update venue: " + error.message);
  }
}






/**
 * 
 * Delete an event by ID.
 * 
 */
export async function deleteVenueService(id: string) {
  try {
    await prisma.venue.delete({ where: { id } });
    return { success: true };
  }  catch (error: any) {
    console.error("Delete Venue Service error:", error);
    throw new Error("Failed to delete venue: " + error.message);
  }
}








/**
 * 
 * Search events based on query string (partial match, case insensitive).
 * 
 */
export async function searchVenueService(query: string): Promise<IVenue[]> {

  if (!query) return [];




  try {
    const events = await prisma.venue.findMany({
      where: {
        name: {
          contains: query,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        name: true,
      },
      take: 10,
    });

    return events;
  }  catch (error: any) {
    console.error("search Venue Service error:", error);
    throw new Error("Failed to search venue: " + error.message);
  }
}






/**
 * 
 * Get a single event by ID (minimal info).
 * 
 */
export async function getVenueByIdService(id: string): Promise<IVenue | null> {
  if (!id) return null;

  try {
    return await prisma.venue.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
      },
    });
  }  catch (error: any) {
    console.error("Get Venue by id Service error:", error);
    throw new Error("Failed to get venue by id: " + error.message);
  }
}
