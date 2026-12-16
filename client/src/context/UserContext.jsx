import { createContext, useState } from "react";

//context that other components can access
export const UserContext = createContext(null);

//this shares authentication information with all the components inside it
export const UserProvider = ({ children }) => {
  //holds authenticated user object when signed in or null when signed out
  const [authUser, setAuthUser] = useState(null);

  const signIn = async (credentials) => {
    //encode credentials as email:password in base64
    const encodedCredentials = btoa(
      `${credentials.emailAddress}:${credentials.password}`
    );

    const response = await fetch("http://localhost:5000/api/users", {
      method: "GET",
      headers: {
        Authorization: `Basic ${encodedCredentials}`,
      },
    });
    //200 means the email and password matched the user in database
    if (response.status === 200) {
      const user = await response.json();
      setAuthUser({ ...user, password: credentials.password });
      return user;
    } else if (response.status === 401) {
      return null;
    } else {
      throw new Error(`Sign in failed with status ${response.status}`);
    }
  };

  //clears the authenticated user state to sign out user
  const signOut = () => {
    setAuthUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        authUser,
        actions: { signIn, signOut },
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
