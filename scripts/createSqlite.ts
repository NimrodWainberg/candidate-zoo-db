import sqlite3 from "sqlite3";
import locations from "../example/locations.json" with { type: "json" };
import cats from "../example/cats.json" with { type: "json" };
import chameleons from "../example/chameleons.json" with { type: "json" };
import elephants from "../example/elephants.json" with { type: "json" };
import zebras from "../example/zebras.json" with { type: "json" };
import {
  Animal,
  Location,
  Cat,
  Elephant,
  Chameleon,
  Zebra,
} from "../shared/types";

const dbPath = "zoo.db";

const zooDB = new sqlite3.Database(dbPath);

zooDB.serialize(() => {
  zooDB.run("PRAGMA foreign_keys = ON", (err) => {
    if (err) console.error(err);
    else console.log("Foreign keys enabled");
  });

  zooDB.run(
    `
  CREATE TABLE IF NOT EXISTS locations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    area INTEGER NOT NULL
  )
`,
    (err) => {
      if (err) console.error(err);
      else console.log("Locations table created");
    },
  );

  zooDB.run(
    `
  CREATE TABLE IF NOT EXISTS animals (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    age INTEGER NOT NULL,
    color TEXT NOT NULL,
    locationId TEXT NOT NULL,
    extra TEXT NOT NULL,
    FOREIGN KEY (locationId) REFERENCES locations(id)
  )
`,
    (err) => {
      if (err) console.error(err);
      else console.log("Animals table created with type column");
    },
  );

  const insertLocation = zooDB.prepare(
    `INSERT INTO locations (id, name, area) VALUES (?, ?, ?)`,
  );
  locations.locations.forEach((location: Location) => {
    insertLocation.run(location.id, location.name, location.area);
  });
  insertLocation.finalize();

  const allAnimals: Animal[] = [
    ...(cats.data as Omit<Cat, "type">[]).map((c) => ({
      ...c,
      type: "cat" as const,
    })),
    ...(chameleons.data as Omit<Chameleon, "type">[]).map((c) => ({
      ...c,
      type: "chameleon" as const,
    })),
    ...(elephants.data as Omit<Elephant, "type">[]).map((e) => ({
      ...e,
      type: "elephant" as const,
    })),
    ...(zebras.data as Omit<Zebra, "type">[]).map((z) => ({
      ...z,
      type: "zebra" as const,
    })),
  ];

  const insertAnimal = zooDB.prepare(
    `INSERT INTO animals (id, name, type, age, color, locationId, extra) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );

  allAnimals.forEach((animal: Animal) => {
    const { id, name, type, age, color, locationId, ...extra } = animal;

    insertAnimal.run(
      id,
      name,
      type,
      age,
      color,
      locationId,
      JSON.stringify(extra),
    );
  });
  insertAnimal.finalize();

  console.log(`Inserted ${allAnimals.length} animals`);

  zooDB.close((err) => {
    if (err) console.error(err);
    else console.log("Database closed");
  });
});
