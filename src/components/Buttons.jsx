import { useContext } from "react";
import ChangeLanguage from "./ChangeLanguage";
import { LanguageContext } from "../context/LanguageContext";

const Buttons = () => {
  const language = useContext(LanguageContext);

  const dir = language.language === "english" ? "ltr" : "rtl";

  return (
    <div style={{ display: "flex", direction: dir }}>
      <ChangeLanguage />
    </div>
  );
};

export default Buttons;
