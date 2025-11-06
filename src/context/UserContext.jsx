//Make a context called UserContext and a context provider component.
//The context should control the username
//The values that are provided to the context should be: username, setUsername

import { createContext, useState } from "react";

// 1: 👇create the Context
export const UserContext = createContext();
// 2: 👇create the Provider Component
export const UserProvider = ({ children }) => {
  const [username, setUsername] = useState("");

  return (
    <UserContext.Provider value={{ username, setUsername }}>
      {children}
    </UserContext.Provider>
  );
};
// (recommended step): create custom hook 🤓
