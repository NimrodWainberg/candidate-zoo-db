import { db } from "../db";
import { animals, locations } from "../db/schema";
import { eq, and, sql } from "drizzle-orm";

type PaginationParams = {
  page?: number;
  limit?: number;
  type?: string;
  locationId?: string;
};

export function getAnimals(paginationParams: PaginationParams) {
  const page = paginationParams?.page || 1;
  const limit = paginationParams?.limit || 10;
  const type = paginationParams?.type;
  const locationId = paginationParams?.locationId;
  const offset = (page - 1) * limit;

  if (!type && !locationId) {
    const paginatedAnimals = db
      .select()
      .from(animals)
      .limit(limit)
      .offset(offset)
      .all();
    const totalCount: number =
      db
        .select({ count: sql<number>`count(*)` })
        .from(animals)
        .get()?.count || 0;

    return {
      data: paginatedAnimals,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      },
    };
  }

  if (type && !locationId) {
    const paginatedAnimals = db
      .select()
      .from(animals)
      .where(eq(animals.type, type))
      .limit(limit)
      .offset(offset)
      .all();
    const totalCount =
      db
        .select({ count: sql<number>`count(*)` })
        .from(animals)
        .where(eq(animals.type, type))
        .get()?.count || 0;

    return {
      data: paginatedAnimals,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      },
    };
  }

  if (!type && locationId) {
    const paginatedAnimals = db
      .select()
      .from(animals)
      .where(eq(animals.locationId, locationId))
      .limit(limit)
      .offset(offset)
      .all();
    const totalCount =
      db
        .select({ count: sql<number>`count(*)` })
        .from(animals)
        .where(eq(animals.locationId, locationId))
        .get()?.count || 0;

    return {
      data: paginatedAnimals,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      },
    };
  }

  if (type && locationId) {
    const paginatedAnimals = db
      .select()
      .from(animals)
      .where(and(eq(animals.type, type), eq(animals.locationId, locationId)))
      .limit(limit)
      .offset(offset)
      .all();
    const totalCount =
      db
        .select({ count: sql<number>`count(*)` })
        .from(animals)
        .where(and(eq(animals.type, type), eq(animals.locationId, locationId)))
        .get()?.count || 0;

    return {
      data: paginatedAnimals,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      },
    };
  }

  return {
    data: [],
    pagination: {
      page,
      limit,
      totalPages: 0,
      totalCount: 0,
    },
  };
}

export function deleteAnimal(id: string) {
  return db.delete(animals).where(eq(animals.id, id)).run();
}

export function updateAnimalLocation(animalId: string, locationId: string) {
  const animal = db
    .select()
    .from(animals)
    .where(eq(animals.id, animalId))
    .get();

  if (!animal) {
    throw new Error(`Animal with ID ${animalId} not found`);
  }

  const location = db
    .select()
    .from(locations)
    .where(eq(locations.id, locationId))
    .get();

  if (!location) {
    throw new Error(`Location with ID ${locationId} not found`);
  }

  const result = db
    .update(animals)
    .set({ locationId: locationId })
    .where(eq(animals.id, animalId))
    .returning()
    .get();

  return result;
}
