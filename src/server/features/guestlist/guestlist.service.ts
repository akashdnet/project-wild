// src/server/features/event/event.service.ts

import { prisma } from "@/server/lib/database/prisma";
import { IGuestlist } from "./guestlist.interface";

/**
 *
 * Fetch all guestlists from database.
 *
 */


export async function getGroupedGuestlistsByEventService() {
  try {
    // First get the grouping with counts
    const groupedGuestlists = await prisma.guestlist.groupBy({
      by: ['eventId'],
      _count: {
        _all: true,
      },
    });

    // Then fetch complete data for each group
    const result = await Promise.all(
      groupedGuestlists.map(async (group:any) => {
        const eventId = group.eventId;

        // Check if eventId is valid
        if (eventId === null || eventId === undefined) {
          return null;
        }

        const eventWithGuests = await prisma.event.findUnique({
          where: { id: eventId },
          include: {
            guestlists: true, // Changed from 'guestlist' to 'guestlists'
          },
        });

        // Skip if no event found
        if (!eventWithGuests) {
          return null;
        }

        return {
          eventId: eventId,
          count: group._count._all,
          event: eventWithGuests,
          guests: eventWithGuests.guestlists || [], // Changed from 'guestlist' to 'guestlists'
        };
      })
    );

    // Filter out null values
    return result.filter(item => item !== null);
  } catch (error:any) {
    throw new Error(`Failed to group guestlists by event: ${error.message}`);
  }
}





export async function fetchGuestlistService() {
  try {
    return await prisma.guestlist.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        event: true,
      },
    });
  } catch (error: any) {
    console.error("fetchGuestlistService error:", error);
    throw new Error("Failed to fetch guestlists: " + error.message);
  }
}

/**
 *
 * Create a new guestlist with validated data.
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

export async function createGuestlistService(data: IGuestlist) {
  // const slug = await generateSlug(data.name)
  try {
    return await prisma.guestlist.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        numberOfGuests: data.numberOfGuests,
        termsAccepted: data.termsAccepted,
        submittedBy: data.submittedBy,
        eventId: data.eventId,
        startDate: data.startDate,
        updatedAt: new Date(),
        
      },
    });
  } catch (error: any) {
    console.log("createGuestlistService error:", error);
    throw new Error("Failed to create guestlist: " + error.message);
  }
}

/**
 *
 * Update an existing guestlist by ID.
 *
 */
export async function updateGuestlistService(id: string, data: IGuestlist) {
  try {
    return await prisma.guestlist.update({
      where: { id },
      data: {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        numberOfGuests: data.numberOfGuests,
        termsAccepted: data.termsAccepted,
        submittedBy: data.submittedBy,
        eventId: data.eventId,
        startDate: data.startDate,
        updatedAt: new Date(),
      },
    });
  } catch (error: any) {
    console.error("updateCitiesService error:", error);
    throw new Error("Failed to update event: " + error.message);
  }
}

/**
 *
 * Delete a guestlist by ID.
 *
 */
export async function deleteGuestlistService(id: string) {
  try {
    await prisma.guestlist.delete({ where: { id } });
    return { success: true };
  } catch (error: any) {
    console.error("deleteGuestlistService error:", error);
    throw new Error("Failed to delete guestlist: " + error.message);
  }
}

/**
 *
 * Search events based on query string (partial match, case insensitive).
 *
 */
export async function searchGuestlistService(
  query: string
): Promise<IGuestlist[]> {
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
    console.error("searchGuestlistService Error:", error);
    return [];
  }
}

/**
 *
 * Get a single guestlist by ID (minimal info).
 *
 */
export async function getGuestlistByIdService(
  id: string
): Promise<IGuestlist | null> {
  if (!id) return null;

  try {
    return await prisma.guestlist.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        event: true,
      },
    });
  } catch (error: any) {
    console.error("getCitiesByIdService Error:", error);
    return null;
  }
}
