// // // import React, { createContext, useReducer } from 'react';
// // // export const AuthContext = createContext();
// // // const initialState = { user: null, token: localStorage.getItem('token') || null };
// // // const reducer = (state, action) => {
// // //   switch(action.type) {
// // //     case 'LOGIN':
// // //       localStorage.setItem('token', action.payload.token);
// // //       return { ...state, token: action.payload.token, user: action.payload.user };
// // //     case 'LOGOUT':
// // //       localStorage.removeItem('token');
// // //       return { ...state, token: null, user: null };
// // //     default:
// // //       return state;
// // //   }
// // // };
// // // export const AuthProvider = ({ children }) => {
// // //   const [state, dispatch] = useReducer(reducer, initialState);
// // //   return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>;
// // // };

// // // import { createContext, useReducer } from "react";

// // // export const AuthContext = createContext();

// // // const initialState = { user: null };

// // // function authReducer(state, action) {
// // //   switch(action.type) {
// // //     case "LOGIN":
// // //       return { ...state, user: action.payload };
// // //     case "LOGOUT":
// // //       return { ...state, user: null };
// // //     default:
// // //       return state;
// // //   }
// // // }

// // // export const AuthProvider = ({ children }) => {
// // //   const [state, dispatch] = useReducer(authReducer, initialState);

// // //   return (
// // //     <AuthContext.Provider value={{ state, dispatch }}>
// // //       {children}
// // //     </AuthContext.Provider>
// // //   );
// // // };

// // // frontend/src/context/AuthContext.js

// // import React, { createContext, useReducer } from 'react';

// // // Initial state
// // const initialState = {
// //   user: null,
// //   token: null,
// //   isAuthenticated: false,
// // };

// // // Reducer function
// // function authReducer(state, action) {
// //   switch(action.type) {
// //     case 'LOGIN':
// //       return {
// //         ...state,
// //         user: action.payload.user,
// //         token: action.payload.token,
// //         isAuthenticated: true,
// //       };
// //     case 'LOGOUT':
// //       return initialState;
// //     default:
// //       return state;
// //   }
// // }

// // // Create context
// // export const AuthContext = createContext(initialState);

// // // Provider component
// // export function AuthProvider({ children }) {
// //   const [state, dispatch] = useReducer(authReducer, initialState);

// //   return (
// //     <AuthContext.Provider value={{ state, dispatch }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }


// import React, { createContext, useReducer } from 'react';

// // Get initial state from localStorage
// const initialState = {
//   user: JSON.parse(localStorage.getItem('user')) || null,
//   token: localStorage.getItem('token') || null,
//   isAuthenticated: !!localStorage.getItem('token'),
// };

// // Reducer function
// function authReducer(state, action) {
//   switch (action.type) {
//     case 'LOGIN':
//       return {
//         ...state,
//         user: action.payload.user,
//         token: action.payload.token,
//         isAuthenticated: true,
//       };
//     case 'LOGOUT':
//       return {
//         user: null,
//         token: null,
//         isAuthenticated: false,
//       };
//     default:
//       return state;
//   }
// }

// // Create context
// export const AuthContext = createContext(initialState);

// // Provider component
// export function AuthProvider({ children }) {
//   const [state, dispatch] = useReducer(authReducer, initialState);

//   // Persist changes to localStorage whenever user logs in or out
//   React.useEffect(() => {
//     if (state.isAuthenticated) {
//       localStorage.setItem('token', state.token);
//       localStorage.setItem('user', JSON.stringify(state.user));
//     } else {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//     }
//   }, [state.isAuthenticated, state.token, state.user]);

//   return (
//     <AuthContext.Provider value={{ state, dispatch }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);
  const [token, setToken] = useState(storedToken || null);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
