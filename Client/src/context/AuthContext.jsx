import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);

  const AuthorizationToken = token ? `Bearer ${token}` : "";

  const fetchAuthorizedUser = async () => {
    if (!token) return null;
    try {
      const response = await fetch("http://localhost:5000/api/user", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: AuthorizationToken,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        console.log("Authorized user data:", data.user);
        return data.user;
      } else {
        console.error("Failed to fetch authorized user:", data.message);
        setUser(null);
        return null;
      }
    } catch (err) {
      console.error("Error fetching authorized user:", err);
      setUser(null);
      return null;
    }
  };

  const login = (userToken) => {
    setToken(userToken);
    localStorage.setItem("loginToken", JSON.stringify(userToken));
    console.log("Token stored:", userToken);
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("loginToken");
    console.log("User logged out");
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("loginToken");
    if (storedToken) {
      const parsedToken = JSON.parse(storedToken);
      setToken(parsedToken);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchAuthorizedUser();
    }
  }, [token]); // runs whenever token changes

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
