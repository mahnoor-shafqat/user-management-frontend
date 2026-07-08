import axios from "axios";
import { useState } from "react";

export default function SearchUser() {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);

  const search = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/users/${id}`);
      setUser(res.data);
    } catch (err) {
      alert("User not found");
    }
  };

  return (
    <div>
      <input placeholder="Enter User ID" onChange={(e) => setId(e.target.value)} />
      <button onClick={search}>Search</button>
      {user && (
        <div>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}
