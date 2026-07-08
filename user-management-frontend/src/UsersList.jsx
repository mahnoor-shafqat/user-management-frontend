import axios from "axios";
import { useState, useEffect } from "react";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get("http://localhost:3000/users");
      setUsers(res.data);
    };
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:3000/users/${id}`);
    setUsers(users.filter((u) => u.id !== id));
  };

  const updateUser = async () => {
    await axios.put(`http://localhost:3000/users/${editUser.id}`, editUser);
    setUsers(users.map((u) => (u.id === editUser.id ? editUser : u)));
    setEditUser(null);
  };

  return (
    <div>
      <h2>Users</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => setEditUser(u)}>Update</button>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editUser && (
        <div>
          <h3>Update User</h3>
          <input value={editUser.name} onChange={(e) => setEditUser({ ...editUser, name: e.target.value })} />
          <input value={editUser.email} onChange={(e) => setEditUser({ ...editUser, email: e.target.value })} />
          <input type="password" value={editUser.password} onChange={(e) => setEditUser({ ...editUser, password: e.target.value })} />
          <button onClick={updateUser}>Save</button>
        </div>
      )}
    </div>
  );
}


