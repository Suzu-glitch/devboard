import { useState, type ReactNode } from "react";
import { UserNameContext } from "./UserNameContext";

const USER_NAME_STORAGE_KEY = "devboard-user-name";

type UserNameProviderProps = {
  children: ReactNode;
};

function UserNameProvider({ children }: UserNameProviderProps) {
  const [userName, setUserNameInState] = useState(
    () => localStorage.getItem(USER_NAME_STORAGE_KEY) ?? "",
  );

  function setUserName(newUserName: string) {
    localStorage.setItem(USER_NAME_STORAGE_KEY, newUserName);
    setUserNameInState(newUserName);
  }

  return (
    <UserNameContext.Provider value={{ userName, setUserName }}>
      {children}
    </UserNameContext.Provider>
  );
}

export default UserNameProvider;
