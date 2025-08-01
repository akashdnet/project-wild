// src/server/features/event/event.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { ICities } from "./cities.interface";




/**
 * 
 * Fetch all cities from database.
 * 
 */
export async function fetchCitiesService() {
  
  try {
    return await prisma.city.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error: any) {
    console.error("fetchCitiesService error:", error);
    throw new Error("Failed to fetch cities: " + error.message);
  }
}






/**
 * 
 * Create a new event with validated data.
 * 
 */

// async function generateSlug(title: string): Promise<string> {
//   const slug = title
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, '-')
//     .replace(/[^\w\-]+/g, '')
//     .replace(/\-\-+/g, '-');

//   const now = new Date();
//   const yyyy = now.getFullYear();
//   const mm = String(now.getMonth() + 1).padStart(2, '0');
//   const dd = String(now.getDate()).padStart(2, '0');
//   const date = `${yyyy}-${mm}-${dd}`;

//   const randLength = Math.floor(Math.random() * 3) + 3; // length: 3 to 5
//   const randomStr = Math.random().toString(36).substring(2, 2 + randLength);

//   return `${slug}-${date}-${randomStr}`;
// }


export async function createCitiesService(data: ICities) {
  // const slug = await generateSlug(data.name)
  try {
    return await prisma.city.create({
      data: {
        title: data.title
      },
    });
  } catch (error: any) {
    console.log("createCitiesService error:", error);
    throw new Error("Failed to create cities: " + error.message);
  }
}





/**
 * 
 * Update an existing event by ID.
 * 
 */
export async function updateCitiesService(id: string, data: ICities) {
  try {
    return await prisma.city.update({
      where: { id },
      data: {
        title:data.title
      },
    });
  } catch (error: any) {
    console.error("updateCitiesService error:", error);
    throw new Error("Failed to update event: " + error.message);
  }
}






/**
 * 
 * Delete an event by ID.
 * 
 */
export async function deleteCitiesService(id: string) {
  try {
    await prisma.city.delete({ where: { id } });
    return { success: true };
  } catch (error: any) {
    console.error("deleteCitiesService error:", error);
    throw new Error("Failed to delete cities: " + error.message);
  }
}








/**
 * 
 * Search events based on query string (partial match, case insensitive).
 * 
 */
export async function searchCitiesService(query: string): Promise<ICities[]> {
  if (!query) return [];

  try {
    const events = await prisma.city.findMany({
      where: {
        title: {
          contains: query,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        title: true,
      },
      take: 10,
    });

    return events;
  } catch (error: any) {
    console.error("searchCitiesService Error:", error);
    return [];
  }
}






/**
 * 
 * Get a single event by ID (minimal info).
 * 
 */
export async function getCitiesByIdService(id: string): Promise<ICities | null> {
  if (!id) return null;

  try {
    return await prisma.city.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
      },
    });
  } catch (error: any) {
    console.error("getCitiesByIdService Error:", error);
    return null;
  }
}
