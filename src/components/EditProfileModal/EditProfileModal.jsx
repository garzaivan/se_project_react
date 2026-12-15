import { useContext, useEffect } from "react";
import { useForm } from "../../hooks/useForm";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const EditProfileModal = ({ isOpen, onClose, onUpdateUser }) => {
  const currentUser = useContext(CurrentUserContext);

  const defaultValues = {
    name: "",
    avatar: "",
  };

  const { values, setValues, handleChange } = useForm(defaultValues);

  useEffect(() => {
    setValues({
      name: currentUser?.name || "",
      avatar: currentUser?.avatar || "",
    });
  }, [currentUser, setValues]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onUpdateUser(values.name, values.avatar);
  }

  return (
    <ModalWithForm
      name="edit-profile-modal"
      title="Change Profile Data"
      buttonText="Save Changes"
      onClose={onClose}
      isOpen={isOpen}
      onSubmit={handleSubmit}
    >
      <label htmlFor="edit-profile-name" className="modal__label">
        Name*
        <input
          name="name"
          id="edit-profile-name"
          type="text"
          className="modal__input"
          placeholder="Name"
          value={values.name}
          onChange={handleChange}
          required
        />
      </label>

      <label htmlFor="edit-profile-avatar" className="modal__label">
        Avatar URL*
        <input
          name="avatar"
          id="edit-profile-avatar"
          type="url"
          className="modal__input"
          placeholder="Avatar URL"
          value={values.avatar}
          onChange={handleChange}
          required
        />
      </label>
    </ModalWithForm>
  );
};

export default EditProfileModal;
