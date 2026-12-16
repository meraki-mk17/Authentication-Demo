import { createContext, useReducer } from "react";

export const AuthContext = createContext();

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { loggedUser: action.payload };
    case "LOGOUT":
      return { loggedUser: null };
    default:
      return state;
  }
}

function getInitialState() {
  try {
    const saved = localStorage.getItem("loggedUser");
    return { loggedUser: saved ? JSON.parse(saved) : null };
  } catch {
    return { loggedUser: null };
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, null, getInitialState);

  return (
    <AuthContext.Provider value={{ loggedUser: state.loggedUser, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}