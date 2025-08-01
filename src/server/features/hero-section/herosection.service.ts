// src/server/features/event/event.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { ICities } from "./herosection.interface";




const isValidObjectId = (id: string | undefined): boolean => /^[0-9a-fA-F]{24}$/.test(id || "");


/**
 * 
 * Fetch all cities from database.
 * 
 */
export async function fetchHSectionService() {
  
  try {
    return await prisma.heroSection.findMany({ orderBy: { createdAt: "desc" } });
  } catch (error: any) {
    console.error("fetch Hero section Service error:", error);
    throw new Error("Failed to fetch hero section: " + error.message);
  }
}









export async function createHSectionService(data:any) {
  const newData = {
  feature_image: data?.feature_image,       
  main_title: data?.main_title,
  main_sub_title: data?.main_sub_title,
  post_author_name: data?.post_author_name,
  main_description: data?.main_description,

  second_image: data?.second_image,
  second_title: data?.second_title,
  second_description: data?.second_description,

  youtube_link: data?.youtube_link,
  quote: data?.quote,
  quote_author: data?.quote_author,

  third_image: data?.third_image,
  third_title: data?.third_title,
  third_description: data?.third_description,

  eventId: isValidObjectId(data.eventId) ? data.eventId : null, 
  isActive: data?.isActive? data?.isActive : false, 

  createdAt: data?.createdAt ? new Date(data.createdAt) : undefined,
  updatedAt: data?.updatedAt ? new Date(data.updatedAt) : undefined,
};

  try {
    if (data.isActive) {
      await prisma.heroSection.updateMany({
        where: { isActive: true },
        data: { isActive: false },
      });
    }

    return await prisma.heroSection.create({
      data: {
        ...newData
      },
    });
  } catch (error: any) {
    console.log("create Hero section Service error:", error);
    throw new Error("Failed to create hero section: " + error.message);
  }
}





/**
 * 
 * Update an existing event by ID.
 * 
 */
export async function updateHSectionService(id: string, data: any) {
    const newData = {
  feature_image: data.feature_image,       
  main_title: data.main_title,
  main_sub_title: data.main_sub_title,
  post_author_name: data.post_author_name,
  main_description: data.main_description,

  second_image: data.second_image,
  second_title: data.second_title,
  second_description: data.second_description,

  youtube_link: data.youtube_link,
  quote: data.quote,
  quote_author: data.quote_author,

  third_image: data.third_image,
  third_title: data.third_title,
  third_description: data.third_description,

  isActive: data.isActive,

  eventId: isValidObjectId(data.eventId) ? data.eventId : null, 

  createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
  updatedAt: data.updatedAt ? new Date(data.updatedAt) : undefined,
};
  try {
    if (data.isActive) {
      await prisma.heroSection.updateMany({
        where: { isActive: true },
        data: { isActive: false },
      });
    }

    return await prisma.heroSection.update({
      where: { id },
      data: {
        ...newData
      },
    });
  } catch (error: any) {
    console.error("update Hero Section Service error:", error);
    throw new Error("Failed to update hero section: " + error.message);
  }
}






/**
 * 
 * Delete an event by ID.
 * 
 */
export async function deleteHSectionService(id: string) {
  try {
    await prisma.heroSection.delete({ where: { id } });
    return { success: true };
  } catch (error: any) {
    console.error("delete Hero section Service error:", error);
    throw new Error("Failed to delete hero section: " + error.message);
  }
}








/**
 * 
 * Search events based on query string (partial match, case insensitive).
 * 
 */
export async function searchHSectionService(query: string): Promise<[]> {
  if (!query) return [];

  try {
    const events = await prisma.heroSection.findMany({
      where: {
        main_title: {
          contains: query,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        main_title: true,
      },
      take: 10,
    });

    return events;
  } catch (error: any) {
    console.error("search Hero section Service Error:", error);
    return [];
  }
}






/**
 * 
 * Get a single event by ID (minimal info).
 * 
 */
export async function getHSectionByIdService(id: string): Promise<[] | null> {
  if (!id) return null;

  try {
    return await prisma.heroSection.findUnique({
      where: { id },
      select: {
        id: true,
        main_title: true,
      },
    });
  } catch (error: any) {
    console.error("getHSectionByIdService Error:", error);
    return null;
  }
}
