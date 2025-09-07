import ThemeContext from "./ThemeContext";
import ThemeComponnet from "./ThemeComponent";
import { useState, useEffect } from "react";
import UserContext from "./UserContext";
import UserList from "./UserList";

export default function App() {
  const getTheme = () => {
    const saveTheme = localStorage.getItem("theme");
    return saveTheme ? JSON.parse(saveTheme) : "light";
  };

  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const [users, setUsers] = useState([]);
  useEffect(function () {
    async function fetchUsers() {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
      const data = await res.json();
      setUsers(data);
    }
    fetchUsers();
  }, []);

  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <ThemeComponnet />
      </ThemeContext.Provider>

      <UserContext.Provider value={{users}}>        
        <UserList />
      </UserContext.Provider>
    </>
  );
}
