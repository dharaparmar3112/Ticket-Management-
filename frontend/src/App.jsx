import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateTicket from "./pages/CreateTicket";

function App() {
  const [user, setUser] = useState(null); // 🔥 important

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/customer" element={<CustomerDashboard setUser={setUser} />} />
        <Route path="/admin" element={<AdminDashboard setUser={setUser} />} />
        <Route path="/create-ticket" element={<CreateTicket setUser={setUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;