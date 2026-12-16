import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";

//get details of a particular course selected from the list
const CourseDetail = () => {
  //useParams reads :id part of URL such as /courses/1 gives us an ID of 1
  const { id } = useParams();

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
      } catch (error) {
        setError(error.message);
      }
    };
    getCourse();
  }, [id]);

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
  return (
    <main>
      <div className="actions--bar">
        <div className="wrap">
          {/*update will be added later */}
          <Link className="button" to={`/courses/${course.id}/update`}>
            Update Course
          </Link>

          {/*Delete will be added later */}
          <button className="button" type="button" disabled>
            Delete Course
          </button>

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
