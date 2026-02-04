import axios from "axios";
import type { AnimalData } from "@shared/types";
type PaginatedResponse = {
  data: AnimalData[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    totalCount: number;
  };
};

export async function fetchAnimals(
  page: number = 1,
  limit: number = 9,
  type?: string,
  locationId?: string,
): Promise<PaginatedResponse> {
  const response = await axios.get("/api/animals", {
    params: { page, limit, type, locationId },
  });
  return response.data;
}

export async function deleteAnimal(id: string) {
  const response = await axios.delete("/api/animal", {
    params: { id },
  });
  return response.data;
}

export async function getLocations() {
  const response = await axios.get("/api/locations");
  return response.data;
}

export async function updateAnimalLocation(id: string, locationId: string) {
  const response = await axios.put("/api/animal", null, {
    params: { id, locationId },
  });
  return response.data;
}

export async function feedAnimal(id: string) {
  const response = await axios.post("/api/animal/feed", null, {
    params: { id },
  });
  return response.data;
}
