export type AnimalType = "cat" | "elephant" | "chameleon" | "zebra";
export const animalTypes: readonly AnimalType[] = [
  "cat",
  "elephant",
  "chameleon",
  "zebra",
];

interface BaseAnimal {
  id: string;
  name: string;
  type: AnimalType;
  age: number;
  color: string;
  locationId: string;
}

export interface Elephant extends BaseAnimal {
  trunkLength: number;
}

export interface Cat extends BaseAnimal {
  remainingSouls: number;
}

export interface Chameleon extends BaseAnimal {
  opacity: number;
}

export interface Zebra extends BaseAnimal {
  numOfStripes: number;
}

export type Animal = Elephant | Cat | Chameleon | Zebra;

export interface Location {
  id: string;
  name: string;
  // Area in m^2
  area: number;
}

export type AnimalData = Animal & {
  extra: string;
};

export type AnimalQueryKey = ["animals", number, AnimalType | "", string];
export type Mood = "happy" | "neutral" | "grumpy" | "dead";

export type AnimalStorageState = {
  hunger: number;
};
