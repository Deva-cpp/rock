import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    role: "mine_control",
  });
  const [loginError, setLoginError] = useState("");

  // Demo credentials
  const demoCredentials = {
    admin: { password: "admin123", role: "system_admin" },
    operator: { password: "operator123", role: "mine_control" },
    miner: { password: "miner123", role: "cave_miner" },
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    const { username, password } = loginData;
    const user = demoCredentials[username];

    if (user && user.password === password) {
      setCurrentUser(user.role);
      setIsAuthenticated(true);
    } else {
      setLoginError(
        "Invalid credentials. Try: admin/admin123, operator/operator123, or miner/miner123"
      );
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setLoginData({ username: "", password: "", role: "mine_control" });
    setLoginError("");
  };

  const value = {
    isAuthenticated,
    currentUser,
    loginData,
    loginError,
    setLoginData,
    handleLogin,
    handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
