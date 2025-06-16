import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  exp: number;
  sub: string;
  firstname?: string;
  lastname?: string;
  picture?: string;
  role?: string;
}

interface AuthContextProps {
  isAuthenticated: boolean;
  token: string | null;
  logout: () => void;
  user: Partial<DecodedToken> | null;
}

const AuthContext = createContext<AuthContextProps>({
  isAuthenticated: false,
  token: null,
  logout: () => {},
  user: null,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<Partial<DecodedToken> | null>(null);
  const [initialized, setInitialized] = useState(false);
  const pathname = usePathname(); // Tracks current route
  const router = useRouter();

  const validateStoredToken = (token: string): boolean => {
    try {
      const decoded: DecodedToken = jwtDecode(token);

      if (decoded.exp * 1000 < Date.now()) {
        console.warn("Token has expired");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Invalid token format", error);
      return false;
    }
  };

  const handleLogout = async () => {
    // Clear token and user state first
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);

    // Then redirect to login page
    window.location.href = "/login";
  };

  const handleAuthCheck = () => {
    const storedToken = localStorage.getItem("token");

    // If we're already on the login page, don't redirect
    const isLoginPage = pathname === "/login";

    if (storedToken) {
      const isValid = validateStoredToken(storedToken);
      if (isValid) {
        const decodedUser = jwtDecode<DecodedToken>(storedToken);
        setToken(storedToken);
        setUser({
          sub: decodedUser.sub,
          firstname: decodedUser.firstname,
          lastname: decodedUser.lastname,
          role: decodedUser.role,
        });

        // If we're on the login page and have a valid token, redirect to dashboard
        if (isLoginPage) {
          const defaultRoutes: { [key: string]: string } = {
            admin: "/admin/dashboard",
            user: "/user/dashboard",
            client: "/client/dashboard",
            staff: "/staff/dashboard",
          };
          const redirectPath =
            defaultRoutes[decodedUser.role as string] || "/user/dashboard";
          window.location.href = redirectPath;
        }
      } else {
        // Token is invalid, clear it
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);

        // Only redirect if not already on login page
        if (!isLoginPage) {
          window.location.href = "/login";
        }
      }
    } else {
      // No token found
      setToken(null);
      setUser(null);

      // Only redirect if not already on login page
      if (!isLoginPage) {
        window.location.href = "/login";
      }
    }
    setInitialized(true);
  };

  // Only run auth check on initial mount and when pathname changes
  useEffect(() => {
    handleAuthCheck();
  }, [pathname]);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: !!token, token, logout: handleLogout, user }}
    >
      {initialized ? children : null}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
