import { useState, useEffect, useContext } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { UserContext } from "../context/UserContext";

//get details of a particular course selected from the list
const CourseDetail = () => {
  //useParams reads :id part of URL such as /courses/1 gives us an ID of 1
  const { id } = useParams();

  //read signed in user info
  const { authUser } = useContext(UserContext);
  const navigate = useNavigate();

  //store the course retuned by the API
  const [course, setCourse] = useState(null);

  //store the message if something goes wrong
  const [error, setError] = useState("");

  useEffect(() => {
    const getCourse = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${id}`);

        if (!response.ok) {
          throw new Error(`Course not found (${response.status})`);
        }
        //API returns this course inside an object: { course:{...} }
        const data = await response.json();
        setCourse(data.course);
      } catch (err) {
        setError(err.message);
      }
    };
    getCourse();
  }, [id]);
  //sends delete /api/courses/:id with basic auth
  const handleDelete = async () => {
    setError("");

    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }
    if (!authUser?.emailAddress || !authUser?.password) {
      setError("You must be signed in to delete course.");
      return;
    }

    try {
      const encodedCredentials = btoa(
        `${authUser.emailAddress}:${authUser.password}`
      );

      const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${encodedCredentials}`,
        },
      });

      if (response.status === 204) {
        navigate("/");
      } else if (response.status === 401 || response.status === 403) {
        setError("You can only delete courses that you own.");
      } else {
        throw new Error(`Couldn't delete course ${response.status}`);
      }
    } catch (err) {
      console.error("Delete course error:", err);
      setError("An error occurred while deleting the course");
    }
  };

  //show error state if something went wrong
  if (error) {
    return (
      <main>
        <div className="wrap">
          <h2>Course Detail</h2>
          <p>{error}</p>
          <Link to="/">Return to List</Link>
        </div>
      </main>
    );
  }
  //show loading message while the API response is in flight
  if (!course) {
    return (
      <main>
        <div className="wrap">
          <p>Loading course ....</p>
        </div>
      </main>
    );
  }

  // Read the course Owner name
  const courseOwner = course["User Object"];

  const isOwner = authUser?.id === course.userId;

  return (
    <main>
      <div className="actions--bar">
        <div className="wrap">
          {/*update and delete only show to owner */}
          {isOwner && (
            <>
              <Link className="button" to={`/courses/${course.id}/update`}>
                Update Course
              </Link>

              {/*Delete added*/}
              <button className="button" type="button" onClick={handleDelete}>
                Delete Course
              </button>
            </>
          )}

          <Link className="button button-secondary" to="/">
            Return to List
          </Link>
        </div>
      </div>

      <div className="wrap">
        <h2>Course Detail</h2>
        <form>
          <div className="main--flex">
            <div>
              <h3 className="course--detail--title">Course</h3>
              <h4 className="course--name">{course.title}</h4>

              {courseOwner && (
                <p>
                  {courseOwner.firstName} {courseOwner.lastName}
                </p>
              )}

              {/*ReactMarkdown turns Markdown text into page content*/}

              <ReactMarkdown>{course.description || ""}</ReactMarkdown>
            </div>
            <div>
              <h3 className="course--detail--title">Estimated Time</h3>
              <p>{course.estimatedTime || "Not Provided"}</p>

              <h3 className="course--detail--title">Materials Needed</h3>
              <ReactMarkdown>{course.materialsNeeded || ""}</ReactMarkdown>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CourseDetail;
