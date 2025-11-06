import UsernameChanger from "./components/UsernameChanger";
import UsernameDisplay from "./components/UsernameDisplay";
import Buttons from "./components/Buttons";
import { UserProvider } from "./context/UserContext";
import "./App.css";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <>
      <LanguageProvider>
        <UserProvider>
          <UsernameChanger />
          <UsernameDisplay />
        </UserProvider>
        <Buttons />
      </LanguageProvider>
    </>
  );
}

export default App;
