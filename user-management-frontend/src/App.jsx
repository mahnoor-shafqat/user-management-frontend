import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import UsersList from "./UsersList";
import SearchUser from "./SearchUser";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/search" element={<SearchUser />} />
      </Routes>
    </BrowserRouter>
  );
}



