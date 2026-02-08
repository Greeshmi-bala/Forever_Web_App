import { createContext, useState } from "react";

export const AdminContext = createContext(null);

const AdminContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");

  const loginAdmin = (token) => {
    setToken(token);
    localStorage.setItem("adminToken", token);
  };

  const logoutAdmin = () => {
    setToken("");
    localStorage.removeItem("adminToken");
  };

  return (
    <AdminContext.Provider value={{ backendUrl, token, loginAdmin, logoutAdmin }}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
