import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(response => setUsers(response.data));
  }, []);

  return (
    <div>
      <h2>Users</h2>

      {users.map(user => (
        <p key={user.id}>
          {user.name} ,  {user.website}
        </p>
      ))}
    </div>
  );
}

export default App;
