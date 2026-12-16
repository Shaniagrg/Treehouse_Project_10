import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

//allow signed in user to create new course via POST
const CreateCourse = () => {
  const { authUser } = useContext(UserContext);
  const navigate = useNavigate();

  //state for each form field
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");
  const [materialsNeeded, setMaterialsNeeded] = useState("");

  //validation error send back by api
  const [errors, setErrors] = useState([]);

  //submit new course
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    //build payload
    const coursePayload = {
      userId: authUser?.id,
      title,
      description,
      estimatedTime,
      materialsNeeded,
    };
    try {
      //encode credentials for Basic Auth if user is signed in
      const headers = {
        "Content-Type": "application/json",
      };
      // api route protected and we send in user email and password as basic auth
      if (authUser?.emailAddress && authUser?.password) {
        const encodedCredentials = btoa(
          `${authUser.emailAddress}:${authUser.password}`
        );
        headers.Authorization = `Basic ${encodedCredentials}`;
      }

      //post reques that creates course
      const response = await fetch("http://localhost:5000/api/courses", {
        method: "POST",
        headers,
        body: JSON.stringify(coursePayload),
      });

      if (response.status === 201) {
        navigate("/");
      } else if (response.status === 400) {
        const data = await response.json();
        setErrors(data.errors || ["Validation failed"]);
      } else {
        throw new Error(`Unexpected response status: ${response.status}`);
      }
    } catch (err) {
      console.error("Error creating course:", err);
      setErrors(["An error occurred while creating course."]);
    }
  };

  //goes back to homepage without saving
  const handleCancel = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <main>
      <div className="wrap">
        <h2>Create Course</h2>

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
          <div className="main--flex">
            <div>
              <label htmlFor="courseTitle">Course Title</label>
              <input
                id="courseTitle"
                name="courseTitle"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <p>
                By {authUser?.firstName} {authUser?.lastName}
              </p>

              <label htmlFor="courseDescription">Course Description</label>
              <textarea
                id="courseDescription"
                name="courseDescription"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
            <div>
              <label htmlFor="estimatedTime">Estimated Time</label>
              <input
                id="estimatedTime"
                name="estimatedTime"
                type="text"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
              />

              <label htmlFor="materialsNeeded">Materials Needed</label>
              <textarea
                id="materialsNeeded"
                name="materialsNeeded"
                value={materialsNeeded}
                onChange={(e) => setMaterialsNeeded(e.target.value)}
              ></textarea>
            </div>
          </div>
          <button className="button" type="submit">
            Create Course
          </button>
          <button 
            className="button button-secondary" 
            type="button"
            onClick={handleCancel}>
            Cancel
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreateCourse;
