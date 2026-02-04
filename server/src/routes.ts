import { Router } from "express";
import { Location } from "@shared/types";
import {
  deleteAnimal,
  getAnimals,
  updateAnimalLocation,
} from "./queries/animals";
import { getLocations } from "./queries/locations";

const router = Router();

router.get("/animals", (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const type = req.query.type as string;
    const locationId = req.query.locationId as string;
    const animals = getAnimals({ page, limit, type, locationId });
    res.json(animals);
  } catch (error: any) {
    console.error("Error fetching animals:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/animal", (req, res) => {
  try {
    const id = req.query.id as string;
    const animal = deleteAnimal(id);
    res.json(animal);
  } catch (error: any) {
    console.error("Error deleting animal:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/locations", (req, res) => {
  try {
    const locations: Location[] = getLocations();
    res.json(locations);
  } catch (error: any) {
    console.error("Error fetching locations:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.put("/animal", (req, res) => {
  try {
    const id = req.query.id as string;
    const locationId = req.query.locationId as string;
    const animal = updateAnimalLocation(id, locationId);
    res.json(animal);
  } catch (error: any) {
    console.error("Error updating animal:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/animal/feed", async (req, res) => {
  try {
    const id = req.query.id as string;
    await new Promise((resolve) => setTimeout(resolve, 5000));
    res.json({ success: true });
  } catch (error: any) {
    console.error("Error feeding animal:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
