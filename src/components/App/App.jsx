import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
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
import { getWeather, filterWeatherData } from "../../utils/weatherApi";
import { coordinates, apiKey } from "../../utils/constants";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnitContext";
import { getItems, addItem, deleteItem } from "../../utils/clothingItems";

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

  const handleLoginClick = () => {
    setActiveModal("login-modal");
  };

  const handleConfirmationClick = () => {
    setActiveModal("confirmation-modal");
  };

  const handleDeleteItem = (id) => {
    return deleteItem(id)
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

  const onAddItem = (inputValues) => {
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weatherType,
    };

    addItem(newCardData)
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

  return (
    <CurrentTemperatureUnitContext.Provider
      value={{ currentTemperatureUnit, handleToggleSwitchChange }}
    >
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
                  />
                  <Footer />
                </>
              }
            />
            <Route
              path="/profile"
              element={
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
                  />
                  <Footer />
                </>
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
        />

        <LoginModal
          name="login-modal"
          isOpen={activeModal === "login-modal"}
          onClose={closeActiveModal}
        />
      </div>
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
