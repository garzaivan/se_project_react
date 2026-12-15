import "./ItemModal.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import close from "../../images/close-icon-white.svg";

function ItemModal({ isOpen, onClose, card, name, handleConfirmationClick }) {
  const currentUser = useContext(CurrentUserContext);
  return (
    <div className={`modal ${isOpen ? "modal__opened" : ""}`}>
      <div className="modal__content modal__type_preview-image" name={name}>
        <button onClick={onClose} type="button" className="modal__close">
          <img src={close} alt="Close Icon" className="modal__close-icon" />
        </button>
        <img src={card.imageUrl} alt={card.name} className="modal__image" />
        <div className="modal__footer">
          <h2 className="modal__caption">{card.name}</h2>
          <p className="modal__weather">Weather: {card.weather}</p>
          {currentUser?._id && card.owner === currentUser._id && (
            <button
              className="modal__delete-item-button"
              onClick={() => {
                handleConfirmationClick();
              }}
            >
              Delete Item
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
