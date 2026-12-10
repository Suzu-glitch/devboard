import { createContext } from "react";

export type UserNameContextValue = {
  userName: string;
  setUserName: (userName: string) => void;
};

export const UserNameContext = createContext<UserNameContextValue>({
  userName: "",
  setUserName: () => {},
});
