import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import AddItemModal from "../AddItemModal/AddItemModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import LoginModal from "../LoginModal/LoginModal";
import Profile from "../Profile/Profile";
import ItemModal from "../ItemModal/ItemModal";
import ConfirmationModal from "../ConfirmationModal/ConfirmationModal";
import EditProfileModal from "../EditProfileModal/EditProfileModal";
import { getWeather, filterWeatherData } from "../../utils/weatherApi";
import { coordinates, apiKey } from "../../utils/constants";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnitContext";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import {
  getItems,
  addItem,
  deleteItem,
  addLike,
  removeLike,
} from "../../utils/clothingItems";
import { register, login, checkToken, updateUser } from "../../utils/auth";

function App() {
  const [weatherData, setWeatherData] = useState({
    type: "",
    temp: { F: 999 },
    city: "",
    condition: "",
    isDay: false,
  });
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [clothingItems, setClothingItems] = useState([]);
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({});

  const navigate = useNavigate();

  const handleToggleSwitchChange = () => {
    setCurrentTemperatureUnit(currentTemperatureUnit === "F" ? "C" : "F");
  };

  const handleCardClick = (card) => {
    setActiveModal("preview-image");
    setSelectedCard(card);
  };

  const handleAddClick = () => {
    setActiveModal("add-garments");
  };

  const handleRegisterClick = () => {
    setActiveModal("register-modal");
  };

  const handleRegister = (name, avatar, email, password) => {
    register(name, avatar, email, password)
      .then(() => {
        closeActiveModal();
        return login(email, password);
      })
      .then((data) => {
        localStorage.setItem("jwt", data.token);
        return checkToken(data.token);
      })
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch(console.error);
  };

  const handleLoginClick = () => {
    setActiveModal("login-modal");
  };

  const handleLogin = (email, password) => {
    login(email, password)
      .then((data) => {
        if (data.token) {
          localStorage.setItem("jwt", data.token);

          return checkToken(data.token);
        }
      })
      .then((user) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        closeActiveModal();
      })
      .catch((err) => {
        console.error("Login failed:", err);
      });
  };

  const handleSignOut = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser(null);
    navigate("/");
  };

  const handleConfirmationClick = () => {
    setActiveModal("confirmation-modal");
  };

  const handleDeleteItem = (id) => {
    const token = localStorage.getItem("jwt");

    return deleteItem(id, token)
      .then(() => {
        setClothingItems((prevItems) =>
          prevItems.filter((item) => item._id !== id),
        );
      })
      .catch((err) => {
        console.error("Failed to delete item:", err);
        throw err;
      });
  };

  const handleCardLike = ({ id, isLiked }) => {
    const token = localStorage.getItem("jwt");

    if (!isLiked) {
      addLike(id, token)
        .then((updatedItem) => {
          setClothingItems((items) =>
            items.map((item) => (item._id === id ? updatedItem : item)),
          );
        })
        .catch(console.error);
    } else {
      removeLike(id, token)
        .then((updatedItem) => {
          setClothingItems((items) =>
            items.map((item) => (item._id === id ? updatedItem : item)),
          );
        })
        .catch(console.error);
    }
  };

  const handleUpdateUser = (name, avatar) => {
    const token = localStorage.getItem("jwt");

    updateUser(name, avatar, token)
      .then((data) => {
        setCurrentUser(data);
        closeActiveModal();
      })
      .catch((err) => {
        console.error("Failed to update profile:", err);
      });
  };

  const onAddItem = (inputValues) => {
    const token = localStorage.getItem("jwt");
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weatherType,
    };

    addItem(newCardData, token)
      .then((data) => {
        setClothingItems([data, ...clothingItems]);
        closeActiveModal();
      })
      .catch(console.error);
  };

  const closeActiveModal = () => {
    setActiveModal("");
  };

  useEffect(() => {
    getWeather(coordinates, apiKey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch(console.error);

    getItems()
      .then((data) => {
        console.log("getItems response:", data);
        setClothingItems(data.reverse());
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (token) {
      checkToken(token)
        .then((data) => {
          setCurrentUser(data);
          setIsLoggedIn(true);
        })
        .catch(console.error);
    }
  }, []);

  return (
    <CurrentTemperatureUnitContext.Provider
      value={{ currentTemperatureUnit, handleToggleSwitchChange }}
    >
      <CurrentUserContext.Provider value={currentUser}>
        <div className="page">
          <div className="page__content">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Header
                      handleAddClick={handleAddClick}
                      weatherData={weatherData}
                      isLoggedIn={isLoggedIn}
                      handleRegisterClick={handleRegisterClick}
                      handleLoginClick={handleLoginClick}
                    />

                    <Main
                      weatherData={weatherData}
                      handleCardClick={handleCardClick}
                      clothingItems={clothingItems}
                      onCardLike={handleCardLike}
                    />

                    <Footer />
                  </>
                }
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <>
                      <Header
                        handleAddClick={handleAddClick}
                        weatherData={weatherData}
                        isLoggedIn={isLoggedIn}
                        handleRegisterClick={handleRegisterClick}
                        handleLoginClick={handleLoginClick}
                      />

                      <Profile
                        clothingItems={clothingItems}
                        handleCardClick={handleCardClick}
                        handleAddClick={handleAddClick}
                        handleEditProfileClick={() =>
                          setActiveModal("edit-profile-modal")
                        }
                        handleCardLike={handleCardLike}
                        handleSignOut={handleSignOut}
                      />

                      <Footer />
                    </>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
          <AddItemModal
            isOpen={activeModal === "add-garments"}
            onClose={closeActiveModal}
            onAddItem={onAddItem}
          />
          <ItemModal
            name="preview-image"
            isOpen={activeModal === "preview-image"}
            card={selectedCard}
            onClose={closeActiveModal}
            handleConfirmationClick={handleConfirmationClick}
          />
          <ConfirmationModal
            name="confirmation-modal"
            isOpen={activeModal === "confirmation-modal"}
            onClose={closeActiveModal}
            handleDeleteItem={handleDeleteItem}
            card={selectedCard}
          />
          <RegisterModal
            name="register-modal"
            isOpen={activeModal === "register-modal"}
            onClose={closeActiveModal}
            onRegister={handleRegister}
            onLoginClick={() => setActiveModal("login-modal")}
          />

          <LoginModal
            name="login-modal"
            isOpen={activeModal === "login-modal"}
            onClose={closeActiveModal}
            onLogin={handleLogin}
            onSignUpClick={() => setActiveModal("register-modal")}
          />

          <EditProfileModal
            isOpen={activeModal === "edit-profile-modal"}
            onClose={closeActiveModal}
            onUpdateUser={handleUpdateUser}
          />
        </div>
      </CurrentUserContext.Provider>
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
