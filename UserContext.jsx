import { createContext, useContext } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const user = {
    name: "Ali",
  };

  const logout = () => {
    alert("Logged Out");
  };

  return (
    <UserContext.Provider value={{ user, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const ctx = useContext(UserContext);

  if (!ctx) {
    throw new Error("useUser must be used inside UserProvider");
  }

  return ctx;
};