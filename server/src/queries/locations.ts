import { db } from "../db";
import { locations } from "../db/schema";
import { Location } from "@shared/types";

export function getLocations(): Location[] {
  return db.select().from(locations).all();
}
