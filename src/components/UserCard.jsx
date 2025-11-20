import React from "react";
import "./UserCard.css";

const UserCard = ({ name, age, location, image }) => {
  return (
    <div className="user-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Location: {location}</p>
    </div>
  );
};

export default UserCard;
