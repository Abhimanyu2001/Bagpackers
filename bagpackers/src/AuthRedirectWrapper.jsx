import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const AuthRedirectWrapper = ({ children }) => {
  const { isAuthenticated, loginWithRedirect, isLoading } = useAuth0();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const timer = setTimeout(() => {
        loginWithRedirect();
      }, 5000); // 5 seconds

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, isLoading, loginWithRedirect]);

  return <>{children}</>;
};

export default AuthRedirectWrapper;
