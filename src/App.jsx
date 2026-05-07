import React, { useEffect, useState } from "react";
import LikeButton from "./LikeButton";

function App() {
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <LikeButton />
      <h1>User Details</h1>
      {users.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Website: {user.website}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;