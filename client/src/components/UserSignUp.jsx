import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const UserSignUp = () => {
  const { actions } = useContext(UserContext);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  //store validation errors returned by api
  const [errors, setErrors] = useState([]);

  //signs them in if it worked or saves error to show page
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    //build payload 
    const userPayload = {
        firstName,
        lastName,
        emailAddress,
        password,
    };

    try{
        const response = await fetch("http://localhost:5000/api/users",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userPayload),
        });

        if (response.status === 201){
            await actions.signIn({emailAddress, password});
            navigate("/")
        }else if (response.status === 400){
            const data = await response.json();
            setErrors(data.errors || ["Validation failed"])
        }else{
            throw new Error(`Unexpected response status: ${response.status}`)
        }
    }catch(err){
        console.error("Sign-up error:", err);
        setErrors(["An error occurred while creating account."])
    }
  };

  const handleCancel = (e) => {
    e.preventDefault();
    navigate("/")
  }
  return (
    <main>
      <div className="form--centered">
        <h2>Sign Up</h2>

        {errors.length > 0 && (
            <div className="validation--errors">
                <h3>Validation Errors</h3>
                <ul>
                    {errors.map((error, index) => (
                        <li key={index}>{error}</li>
                    ))}
                </ul>
            </div>
        )}
        <form onSubmit={handleSubmit}>
            <label htmlFor="firstName">First Name</label>
            <input 
                id="firstName" 
                name="firstName" 
                type="text" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />

            <label htmlFor="lastName">Last Name</label>
            <input 
                id="lastName" 
                name="lastName" 
                type="text" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
            />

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

            <button className="button" type="submit">Sign Up</button>
            <button className="button button-secondary" type= "button" onClick={handleCancel}>Cancel</button>
        </form>
            <p>Already have a user account? Click here to {" "} <Link to="/signin">sign in</Link>!</p> 
      </div>
    </main>
  );
};

export default UserSignUp;
