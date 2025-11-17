// context/context.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { getSession } from "../services/storageService";


const AuthContext = createContext();

export const ContextProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    console.log("current page", currentPage);
  }, [currentPage])
  useEffect(() => {
    const restoreSession = async () => {
      const session = await getSession();
      if (session?.user) {
        setAuth(session.user);
      }
      setLoading(false);
    };
    restoreSession();
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading, setLoading, currentPage, setCurrentPage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useGlobal = () => useContext(AuthContext);
