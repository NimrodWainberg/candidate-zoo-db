import { JSX } from "react";
import "./reload.css";
const handleClearAllAnimals = (): void => {
  const keys: string[] = Object.keys(localStorage).filter((key: string) =>
    key.startsWith("animal-"),
  );

  keys.forEach((key: string) => localStorage.removeItem(key));

  window.location.reload();
};

const Reload = (): JSX.Element => {
  return (
    <button
      onClick={handleClearAllAnimals}
      className="clearButton"
      title="Reset all animal hunger levels">
      🔄
    </button>
  );
};

export default Reload;
