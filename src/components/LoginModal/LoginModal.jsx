import { useForm } from "../../hooks/useForm";
import { login } from "../../utils/auth";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const LoginModal = ({ isOpen, onClose, onLogin, onSignUpClick }) => {
  const defaultValues = {
    email: "",
    password: "",
  };

  const { values, handleChange, setValues } = useForm(defaultValues);

  function handleSubmit(evt) {
    evt.preventDefault();
    onLogin(values.email, values.password);
    handleClose();
  }

  function handleClose() {
    setValues(defaultValues);
    onClose();
  }

  return (
    <ModalWithForm
      name="login-modal"
      title="Log In"
      buttonText="Log In"
      secondaryButtonText="or Sign Up"
      onSecondaryClick={onSignUpClick}
      onClose={onClose}
      isOpen={isOpen}
      onSubmit={handleSubmit}
    >
      <label htmlFor="login-email" className="modal__label">
        Email
        <input
          name="email"
          id="login-email"
          type="email"
          className="modal__input"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
          required
        />
      </label>

      <label htmlFor="login-password" className="modal__label">
        Password
        <input
          name="password"
          id="login-password"
          type="password"
          className="modal__input"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
          required
        />
      </label>
    </ModalWithForm>
  );
};

export default LoginModal;
