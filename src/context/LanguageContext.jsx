//Make a context called LanguageContext and a context provider component.
//The context should control the language of the website

import { useState } from "react";
import { createContext } from "react";

// The values that are provided to the context should be: language, toggleLanguage
// Create functions in the context provider the toggle the language
// The language should be Hebrew or English

// 1: 👇create the Context
export const LanguageContext = createContext();

// 2: 👇create the Provider Component
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("english");

  const togleLanguage = () => {
    setLanguage(language === "english" ? "עברית" : "english");
  };

  return (
    <LanguageContext.Provider value={{ language, togleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// (recommended step): create custom hook 🤓
