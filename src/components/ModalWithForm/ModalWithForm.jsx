import "./ModalWithForm.css";
import close from "../../images/close-icon.svg";

const ModalWithForm = ({
  children,
  buttonText = "Add Garment",
  secondaryButtonText,
  title,
  isOpen,
  onClose,
  name,
  onSubmit,
  onSecondaryClick,
}) => {
  return (
    <div className={`modal ${isOpen ? "modal__opened" : ""}`}>
      <div className="modal__content">
        <h2 className="modal__title">{title}</h2>
        <button onClick={onClose} type="button" className="modal__close">
          <img src={close} alt="close icon" className="modal__close-icon" />
        </button>
        <form
          className="modal__type_add-garment"
          name={name}
          onSubmit={onSubmit}
        >
          {children}
          <div className="modal__auth-btns">
            <button
              type="submit"
              className={
                name === "add-garments"
                  ? "modal__submit-btn"
                  : "modal__auth-submit-btn"
              }
            >
              {buttonText}
            </button>

            {secondaryButtonText && (
              <button
                type="button"
                className="modal__secondary-btn"
                onClick={onSecondaryClick}
              >
                {secondaryButtonText}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalWithForm;
