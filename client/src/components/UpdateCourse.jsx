import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const UpdateCourse = () => {
  //allows users to fetch existing course and update via PUT /api/courses/:id
  const { id } = useParams();

  const { authUser } = useContext(UserContext);
  const navigate = useNavigate();

  //state for each form field
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");
  const [materialsNeeded, setMaterialsNeeded] = useState("");
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authorName, setAuthorName] = useState("");

  //dependencies is id
  useEffect(() => {
    async function loadCourse() {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${id}`);

        if (!response.ok) {
          throw new Error(`Couldn't load course (${response.status})`);
        }
        //api send the {course: {...}}
        const data = await response.json();
        const course = data.course;

        //put the existing value in the form
        setTitle(course.title ?? "");
        setDescription(course.description ?? "");
        setEstimatedTime(course.estimatedTime ?? "");
        setMaterialsNeeded(course.materialsNeeded ?? "");

        const owner = course["User Object"];
        setAuthorName(
          `${owner?.firstName ?? ""} ${owner?.lastName ?? ""}`.trim()
        );
      } catch (error) {
        setErrors([error.message]);
      } finally {
        //turn off loading even when it fails
        setLoading(false);
      }
    }
    loadCourse();
  }, [id]);

  //runs when we send changes with PUT
  async function handleSubmit(event) {
    event.preventDefault();
    setErrors([]);
    try {
      const encodedCredentials = btoa(
        `${authUser.emailAddress}:${authUser.password}`
      );
      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${encodedCredentials}`,
        },
        body: JSON.stringify({
          title,
          description,
          estimatedTime,
          materialsNeeded,
        }),
      });

      if (response.status === 400) {
        const data = await response.json();
        setErrors(data.errors ?? ["Please check the course information."]);
        return;
      }

      if (response.status === 403) {
        setErrors(["You can only update your own courses"]);
        return;
      }

      if (!response.ok) {
        throw new Error(`Could not update course (${response.status})`);
      }
      // success 200
      navigate(`/courses/${id}`);
    } catch (error) {
      setErrors([error.message]);
    }
  }

  if (loading) return <p>Loading course .....</p>;

  if (!authUser) {
    return <p>Please sign in to edit course</p>;
  }

  return (
    <main>
      <div className="wrap">
        <h2>Update Course</h2>

        {errors.length > 0 && (
          <div className="validation--errors">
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
                onChange={(event) => setTitle(event.target.value)}
              />

              <p>By {authorName}</p>

              <label htmlFor="courseDescription">Course Description</label>
              <textarea
                id="courseDescription"
                name="courseDescription"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              ></textarea>
            </div>
            <div>
              <label htmlFor="estimatedTime">Estimated Time</label>
              <input
                id="estimatedTime"
                name="estimatedTime"
                type="text"
                value={estimatedTime}
                onChange={(event) => setEstimatedTime(event.target.value)}
              />

              <label htmlFor="materialsNeeded">Materials Needed</label>
              <textarea
                id="materialsNeeded"
                name="materialsNeeded"
                value={materialsNeeded}
                onChange={(event) => setMaterialsNeeded(event.target.value)}
              ></textarea>
            </div>
          </div>
          <button className="button" type="submit">
            Update Course
          </button>
          <button
            className="button button-secondary"
            type="button"
            onClick={() => navigate(`/courses/${id}`)}
          >
            Cancel
          </button>
        </form>
      </div>
    </main>
  );
};

export default UpdateCourse;
