import { useState, useEffect } from "react";
import { AnimalStorageState, Mood } from "@shared";
import { feedAnimal } from "@api";

export const useAnimalState = (animalId: string) => {
  const storageKey: string = `animal-${animalId}`;
  const [hunger, setHunger] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: AnimalStorageState = JSON.parse(saved);
        return parsed.hunger;
      }
    } catch (error) {
      console.error("Failed to load from localStorage:", error);
    }
    return 0;
  });
  const [isFeeding, setIsFeeding] = useState<boolean>(false);

  useEffect(() => {
    const state: AnimalStorageState = {
      hunger,
    };
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [hunger, storageKey]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHunger((prev) => {
        if (isFeeding) return prev;
        if (prev >= 100) {
          return 100;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isFeeding]);

  const getMood = (currentHunger: number): Mood => {
    if (currentHunger >= 100) return "dead";
    if (currentHunger > 70) return "grumpy";
    if (currentHunger > 30) return "neutral";
    return "happy";
  };

  const mood = getMood(hunger);

  const feed = async (id: string) => {
    setIsFeeding(true);
    try {
      await feedAnimal(id);
      setHunger(0);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    } finally {
      setIsFeeding(false);
    }
  };

  return {
    hunger,
    mood,
    feed,
    isFeedingDisabled: isFeeding || mood === "dead",
  };
};
