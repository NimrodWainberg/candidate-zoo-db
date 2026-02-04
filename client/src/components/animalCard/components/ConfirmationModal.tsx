import { type JSX } from "react";
import { createPortal } from "react-dom";
import "./confirmationModal.css";

type ConfirmationModalProps = {
  onClose: () => void;
  onConfirm: () => void;
};

const ConfirmationModal = ({
  onClose,
  onConfirm,
}: ConfirmationModalProps): JSX.Element => {
  return createPortal(
    <div className="confirmationModalContainer">
      <div className="confirmationModalContent">
        <h3>Delete Animal</h3>
        <p>Are you sure you want to delete this animal?</p>
        <div className="confirmationModalButtons">
          <button className="confirmationModalButton cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="confirmationModalButton confirm"
            onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default ConfirmationModal;
