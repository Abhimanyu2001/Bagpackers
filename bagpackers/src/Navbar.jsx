import { MdOutlineTravelExplore } from "react-icons/md";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { isLoading, isAuthenticated, error, loginWithRedirect: login, logout: auth0Logout, user } = useAuth0();

  const logout = () =>
    auth0Logout({ logoutParams: { returnTo: window.location.origin } });

  return (
    <nav class="navbar bg-dark border-bottom border-body" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Bagpackers <MdOutlineTravelExplore />
        </Link>

        {isLoading && <p className="text-white mb-0">Loading...</p>}
        {error && <p className="text-danger mb-0">Error: {error.message}</p>}


        {/* Show login / logout button */}
        {isAuthenticated ? (
          <button class="btn btn-warning" onClick={logout}>
            Logout
          </button>
        ) : (
          <button class="btn btn-info" onClick={login}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
