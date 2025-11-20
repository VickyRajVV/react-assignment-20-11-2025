import React, { useState, useEffect } from "react";
import { users } from "../data/users";
import UserCard from "./UserCard";
import "./UsersList.css";

const UsersList = () => {
  const [showUsers, setShowUsers] = useState(false);
  const [userData, setUserData] = useState([]);

  // Load data only after click
  useEffect(() => {
    if (showUsers) {
      setUserData(users);
    }
  }, [showUsers]);

  return (
    <div className="container">
      <h1>User Directory</h1>

      {!showUsers && (
        <button className="btn" onClick={() => setShowUsers(true)}>
          Show All Users
        </button>
      )}

      <div className="user-grid">
        {userData.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            age={user.age}
            location={user.location}
            image={user.image}
          />
        ))}
      </div>
    </div>
  );
};

export default UsersList;
