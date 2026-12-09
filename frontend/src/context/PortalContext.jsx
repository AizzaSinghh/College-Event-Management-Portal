import { createContext, useContext, useEffect, useState } from "react";

const PortalContext = createContext(null);
const USER_KEY = "cp_user";
const ROLE_KEY = "cp_role";
const THEME_KEY = "cp_theme";

function readInitialUser() {
  try {
    const role = localStorage.getItem(ROLE_KEY);
    const user = JSON.parse(localStorage.getItem(USER_KEY));

    if (
      (role === "student" || role === "organizer") &&
      user?.role === role &&
      typeof user.email === "string"
    ) {
      return user;
    }
  } catch {
    // Treat unreadable browser data as a signed-out state.
  }

  return null;
}

function readInitialTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function PortalProvider({ children }) {
  const [user, setUser] = useState(readInitialUser);
  const [theme, setTheme] = useState(readInitialTheme);

  function startSession({ name, email, role, orgName = "" }) {
    setUser({ name, email, role, orgName });
  }

  function signOut() {
    setUser(null);
  }

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        localStorage.setItem(ROLE_KEY, user.role);
      } else {
        localStorage.removeItem(ROLE_KEY);
        localStorage.removeItem(USER_KEY);
      }
    } catch (error) {
      console.warn("Could not save the sign-in state.", error);
    }
  }, [user]);

  useEffect(() => {
    document.body.classList.toggle("theme-dark", theme === "dark");

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  }, [theme]);

  return (
    <PortalContext.Provider
      value={{ user, theme, startSession, signOut, toggleTheme }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const portal = useContext(PortalContext);

  if (portal === null) {
    throw new Error("usePortal must be used inside PortalProvider.");
  }

  return portal;
}