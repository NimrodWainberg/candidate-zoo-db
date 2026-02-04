import type { Location, AnimalType } from "@shared/types";
import "./Filters.css";

type FiltersProps = {
  selectedType: AnimalType | "";
  selectedLocation: string;
  onFilterType: (type: AnimalType | "") => void;
  onFilterLocation: (locationId: string) => void;
  filterOptions: {
    animalTypes: readonly AnimalType[];
    locations: Location[];
  };
};

const Filters = ({
  selectedType,
  selectedLocation,
  onFilterType,
  onFilterLocation,
  filterOptions,
}: FiltersProps): JSX.Element => {
  const handleFilterLocation = (
    e: React.ChangeEvent<HTMLSelectElement>,
  ): void => {
    if (e.target.value === selectedLocation) {
      return;
    }
    onFilterLocation(e.target.value);
  };

  const handleFilterType = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    if (e.target.value === selectedType) {
      return;
    }
    onFilterType(e.target.value as AnimalType | "");
  };

  return (
    <div className="filtersContainer">
      <div className="filterGroup">
        <label htmlFor="typeFilter">Type:</label>
        <select
          id="typeFilter"
          className="filterSelect"
          value={selectedType}
          onChange={handleFilterType}>
          <option value="">All</option>
          {filterOptions.animalTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filterGroup">
        <label htmlFor="locationFilter">Location:</label>
        <select
          id="locationFilter"
          className="filterSelect"
          value={selectedLocation}
          onChange={handleFilterLocation}>
          <option value="">All</option>
          {filterOptions.locations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
