import { AnimalData, Location } from "@shared";
import { ReactNode, useState, type JSX } from "react";
import {
  createCatIcon,
  createElephantIcon,
  createChameleonIcon,
  createZebraIcon,
} from "../../res/icons";

import "./animalCard.css";
import ConfirmationModal from "./components/ConfirmationModal";
import { useAnimalState } from "../../hooks/useAnimalState";
import { toast } from "react-hot-toast";

type AnimalCardProps = {
  animal: AnimalData;
  locations: Location[];
  onDelete: (id: string) => void;
  onUpdateLocation: (animalId: string, locationId: string) => void;
};

const getIcon = (animal: AnimalData): ReactNode => {
  const icon =
    animal.type === "cat"
      ? createCatIcon
      : animal.type === "elephant"
        ? createElephantIcon
        : animal.type === "chameleon"
          ? createChameleonIcon
          : animal.type === "zebra"
            ? createZebraIcon
            : null;
  return icon?.({ css: { fill: animal.color } });
};

const AnimalCard = ({
  animal,
  locations,
  onDelete,
  onUpdateLocation,
}: AnimalCardProps): JSX.Element => {
  const [showConfirmationModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const extraData = Object.entries(JSON.parse(animal.extra)).map(
    ([key, value]) => `${key}: ${value}`,
  );

  const { hunger, mood, feed, isFeedingDisabled } = useAnimalState(animal.id);

  const handleDelete = async () => {
    onDelete(animal.id);
    setShowConfirmationModal(false);
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === animal.locationId) {
      return;
    }

    onUpdateLocation(animal.id, e.target.value);
  };

  const handleFeed = async () => {
    const result = await feed(animal.id);
    if (result.success) {
      toast.success(`${animal.name} fed! 🍖`);
    } else {
      toast.error(`Failed to feed ${animal.name} 😿`);
    }
  };

  const statsSection: JSX.Element = (
    <div className="animalCardStats">
      <div className="statRow">
        <span>Mood</span>
        <span className={`moodBadge mood-${mood}`}>{mood}</span>
      </div>
      <div>
        <div className="statRow">
          <span>Hunger</span>
          <span>{hunger}%</span>
        </div>
        <div className="hungerBarContainer">
          <div
            className={`hungerBarFill mood-${mood}`}
            style={{ width: `${hunger}%` }}
          />
        </div>
      </div>
    </div>
  );

  const controlsSection: JSX.Element = (
    <div className="animalCardControls">
      <select
        className="animalCardLocationSelect"
        value={animal.locationId}
        onClick={(e) => e.stopPropagation()}
        onChange={handleLocationChange}>
        {locations.map((location) => (
          <option key={location.id} value={location.id}>
            {location.name}
          </option>
        ))}
      </select>
      <button
        className="feedButton"
        onClick={handleFeed}
        disabled={isFeedingDisabled}>
        {isFeedingDisabled && mood !== "dead" ? "Feeding..." : "Feed"}
      </button>
    </div>
  );

  return (
    <div className="animalCardContainer">
      <button
        className="animalCardDeleteButton"
        onClick={() => setShowConfirmationModal(true)}
        aria-label="Delete animal">
        ✕
      </button>

      <div className="animalCardIconContainer">{getIcon(animal)}</div>

      <div className="animalCardDetails">
        <div className="animalCardTextContent">
          <h4 className="animalCardTitle">{animal.name}</h4>
          <div className="animalCardSubtitle">
            <span style={{ textTransform: "capitalize" }}>{animal.type}</span>
            <span>•</span>
            <span>{animal.age} years old</span>
          </div>
          <div className="animalCardExtra">
            {extraData.map((data) => (
              <span className="extraBadge" key={data}>
                {data}
              </span>
            ))}
          </div>
        </div>
        {statsSection}
        {controlsSection}
      </div>

      {showConfirmationModal && (
        <ConfirmationModal
          onClose={() => setShowConfirmationModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default AnimalCard;
