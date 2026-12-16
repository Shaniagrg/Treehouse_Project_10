//link allow us to nevigate between pages without refreshing the browser which is fast
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  //get signed in user
  const { authUser, actions } = useContext(UserContext);

  //runs when sign out button is clicked
  const handleSignOut = () => {
    actions.signOut();
  };
  return (
    <header>
      <div className="wrap header--flex">
        <h1 className="header--logo">
          {/*Clicking Courses returns to the homepage */}
          <Link to="/">Courses</Link>
        </h1>
        <nav>
          {/*check if user is signed in */}
          {authUser ? (
            <ul className="header--signedin">
              <li>
                Welcome, {authUser.firstName} {authUser.lastName}!
              </li>
              <li>
                <Link to={"/"} onClick={handleSignOut}>
                  Sign Out
                </Link>
              </li>
            </ul>
          ) : (
            <ul className="header--signedout">
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
              <li>
                <Link to="/signin">Sign In</Link>
              </li>
            </ul>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
