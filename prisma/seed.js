import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const data = [
  {"title": "Los Angeles"},
  {"title": "Chicago"},
  {"title": "New York"},
  {"title": "Houston"},
  {"title": "Phoenix"},
  {"title": "San Antonio"},
  {"title": "San Diego"},
  {"title": "Dallas"},
  {"title": "San Jose"},
  {"title": "Austin"}
]


async function createDummyPosts() {
  try {
    const newData = await prisma.city.createMany({
      data: data,
    });

    console.log(`✅ Successfully added ${newData} venue`);
  } catch (error) {
    console.error("❌ Error seeding data:", error.message);
  }
}

createDummyPosts();
