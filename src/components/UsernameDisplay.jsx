import { useContext } from "react";
import { UserContext } from "../context/UserContext";
/**
 *  This component should render the current username
 */
const UsernameDisplay = () => {
  // 👇 Find the current username and then show it
  const user = useContext(UserContext);

  return <div>{user.username}</div>;
};

export default UsernameDisplay;
