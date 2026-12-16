import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import ValidationErrors from "./ValidationErrors";

const UserSignIn = () => {
  //pull whole actions group
  const { actions } = useContext(UserContext);
  const navigate = useNavigate();

  //state for email, pasword and error message
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      //pass an object with email and password
      const user = await actions.signIn({ emailAddress, password });

      if (user) {
        navigate("/");
      } else {
        setErrorMessage("Sign-in unsuccessful");
      }
    } catch (error) {
      console.error("Sign-in error", error);
      setErrorMessage(
        "An error occurred while signing in. Please try again later"
      );
    }
  };

  //return to homepage without signing in
  const handleCancel = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <main>
      <div className="form--centered">
        <h2>Sign In</h2>

        <ValidationErrors errors={errorMessage ? [errorMessage]: []}/>
        <form onSubmit={handleSubmit}>
          <label htmlFor="emailAddress">Email Address</label>
          <input
            id="emailAddress"
            name="emailAddress"
            type="email"
            value={emailAddress}
            onChange={(e) => setEmailAddress(e.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="button" type="submit">
            Sign In
          </button>
          <button
            className="button button-secondary"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </form>

        <p>
          Don't have a user account? Click here to{" "}
          <Link to="/signup">sign up</Link>!
        </p>
      </div>
    </main>
  );
};

export default UserSignIn;
