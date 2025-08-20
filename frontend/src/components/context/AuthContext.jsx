import { useAuth as clerkAuth, useClerk, useUser } from "@clerk/clerk-react";
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken } = clerkAuth(); // useAuth hook from Clerk
  const { signOut } = useClerk(); // Correct hook to get signOut
  const [loading, setLoading] = useState(true);
  const [localUser, setLocalUser] = useState(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn && user) {
      const publicMetadata = user.publicMetadata || {};
      setLocalUser({
        id: user.id,
        name: user.fullName,
        email: user.primaryEmailAddress?.emailAddress || "",
        imageUrl: user.imageUrl,
        role: publicMetadata.role || "student",
        paymentDone: publicMetadata.paymentDone || false,
        referralCode: publicMetadata.referralCode || "",
      });

      // Optional: Store JWT token in localStorage
      (async () => {
        const token = await getToken();
        if (token) {
          localStorage.setItem("token", token);
          console.log("JWT stored:", token);
        }
      })();
    } else {
      setLocalUser(null);
    }

    setLoading(false);
  }, [isLoaded, isSignedIn, user, getToken]);

  const logout = async () => {
    await signOut();
    setLocalUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user: localUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
