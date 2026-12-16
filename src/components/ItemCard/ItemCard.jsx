import "./ItemCard.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import liked from "../../images/liked-icon.svg";
import unliked from "../../images/unliked-icon.svg";

function ItemCard({ item, onCardClick, onCardLike }) {
  const currentUser = useContext(CurrentUserContext);

  const handleCardClick = () => {
    onCardClick(item);
  };

  const isLiked = Boolean(
    currentUser?._id && item.likes?.some((id) => id === currentUser._id),
  );

  const handleLike = () => {
    onCardLike({
      id: item._id,
      isLiked,
    });
  };

  const itemLikeButtonClassName = `card__like-button ${
    isLiked ? "card__like-button_liked" : ""
  }`;

  return (
    <li className="card">
      <div className="card__header">
        <h2 className="card__name">{item.name}</h2>
        {currentUser?._id && (
          <button
            type="button"
            className={itemLikeButtonClassName}
            onClick={handleLike}
          >
            <img
              src={isLiked ? liked : unliked}
              alt={isLiked ? "Liked" : "Not liked"}
            />
          </button>
        )}
      </div>

      <img
        onClick={handleCardClick}
        src={item.imageUrl}
        alt={item.name}
        className="card__image"
      />
    </li>
  );
}

export default ItemCard;
