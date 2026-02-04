import { type JSX, useState } from "react";
import {
  deleteAnimal,
  fetchAnimals,
  getLocations,
  updateAnimalLocation,
} from "@api";
import {
  type AnimalType,
  animalTypes,
  type AnimalQueryKey,
  AnimalData,
} from "@shared";
import AnimalCard from "./components/animalCard/AnimalCard";
import Pages from "./components/pages/Pages";
import "./app.css";
import Filters from "./components/filters/Filters";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import Reload from "./components/reload/Reload";

const LIMIT = 9;

export default function App(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedType, setSelectedType] = useState<AnimalType | "">("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const queryClient = useQueryClient();

  const {
    data: animalsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: [
      "animals",
      currentPage,
      selectedType,
      selectedLocation,
    ] as AnimalQueryKey,
    queryFn: () =>
      fetchAnimals(currentPage, LIMIT, selectedType, selectedLocation),
  });

  const { data: locationsData } = useQuery({
    queryKey: ["locations"],
    queryFn: getLocations,
  });

  const animals: AnimalData[] = animalsData?.data ?? [];
  const totalPages: number = animalsData?.pagination.totalPages ?? 0;

  const locations = locationsData ?? [];

  const deleteMutation = useMutation({
    mutationFn: (animalId: string) => deleteAnimal(animalId),
    onSuccess: (_, animalId: string) => {
      const animal = animals.find((animal) => animal.id === animalId);
      queryClient.invalidateQueries({
        queryKey: ["animals"],
        predicate: (query) => {
          const queryKey = query.queryKey as AnimalQueryKey;
          const page = queryKey[1];
          return page >= currentPage;
        },
      });
      toast.success(`${animal?.name} deleted successfully! 🗑️`);
    },
    onError: (_, animalId: string) => {
      const animal = animals.find((animal) => animal.id === animalId);
      toast.error(`Failed to delete ${animal?.name} 😿`);
    },
  });

  const updateLocationMutation = useMutation({
    mutationFn: ({
      animalId,
      locationId,
    }: {
      animalId: string;
      locationId: string;
    }) => updateAnimalLocation(animalId, locationId),
    onSuccess: (_, { animalId }) => {
      const animal = animals.find((animal) => animal.id === animalId);
      queryClient.invalidateQueries({ queryKey: ["animals"] });
      toast.success(`${animal?.name} location updated! 🏡`);
    },
    onError: (_, { animalId }) => {
      const animal = animals.find((animal) => animal.id === animalId);
      toast.error(`Failed to update ${animal?.name} location 😿`);
    },
  });

  const removeAnimal = (animalId: string): void => {
    deleteMutation.mutate(animalId);
  };

  const handleUpdateLocation = (animalId: string, locationId: string): void => {
    updateLocationMutation.mutate({ animalId, locationId });
  };

  const handleFilterType = (type: AnimalType | ""): void => {
    setSelectedType(type);
    setCurrentPage(1);
  };

  const handleFilterLocation = (locationId: string): void => {
    setSelectedLocation(locationId);
    setCurrentPage(1);
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>Could not load animals</p>;
  }

  return (
    <div className="appContainer">
      <div className="toolbar">
        <Filters
          selectedType={selectedType}
          selectedLocation={selectedLocation}
          onFilterType={handleFilterType}
          onFilterLocation={handleFilterLocation}
          filterOptions={{
            animalTypes,
            locations,
          }}
        />
        <Reload />
      </div>
      <div className="animalsCardContainer">
        {animals.map((animal) => (
          <AnimalCard
            key={animal.id}
            animal={animal}
            locations={locations}
            onDelete={removeAnimal}
            onUpdateLocation={handleUpdateLocation}
          />
        ))}
      </div>
      <Pages
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      <Toaster position="top-right" />
    </div>
  );
}
