import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { LanguageContext } from "../context/LanguageContext";
/**
 * This component should have an input and a button that changes the username to the input's value
 * the text in the component should be in the current language of the website, and the classnames should correspond with the current theme
 */
const UsernameChanger = () => {
  const [text, setText] = useState("");
  // 1. 👇 Create a function that will change the username
  const user = useContext(UserContext);

  function changeUsername() {
    // 🔥 Change the username
    user.setUsername(text);
  }

  // 2. 🌟 Find the current language
  const language = useContext(LanguageContext).language;

  const headingStr = language === "english" ? "What is your name?" : "?מה שמך";
  const btnStr = language === "english" ? "change username" : "שנה שם משתמש";

  function handleChange(event) {
    setText(event.target.value);
  }

  return (
    <div>
      <span>{headingStr}</span>
      <br />
      <br />
      <input value={text} onChange={handleChange} />
      <br />
      <br />
      <button
        className={`${""}-theme-button clickable`}
        onClick={changeUsername}
      >
        {btnStr}
      </button>
    </div>
  );
};

export default UsernameChanger;
