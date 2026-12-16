import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Courses = () => {
  //store courses received from our api
  const [courses, setCourses] = useState([]);

  //store the message if something goes wrong
  const [error, setError] = useState("");

  //get courses when the component first loads
  useEffect(() => {
    //funtion to fetch courses from the API
    const getCourses = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/courses");

        if (!response.ok) {
          throw new Error("Unable to retrieve courses");
        }

        const data = await response.json();

        //save the courses in the state
        setCourses(data.courses);
      } catch (error) {
        setError(error.message);
      }
    };

    //Run the function
    getCourses();
  }, []);

  return (
    <main>
      <div className="wrap main--grid">
        {/*show message if the API request fails */}
        {error && <p>{error}</p>}

        {/*display every course received from the api */}
        {courses.map((course) => (
          <Link
            className="course--module course--link"
            to={`/courses/${course.id}`}
            key={course.id}
          >
            <h2 className="course--label">Course</h2>
            <h3 className="course--title">{course.title}</h3>
          </Link>
        ))}
        <Link
          className="course--module course--add--module"
          to="/courses/create"
        >
          <span className="course--add--title">
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              viewBox="0 0 13 13"
              className="add"
            >
              <polygon points="7,6 7,0 6,0 6,6 0,6 0,7 6,7 6,13 7,13 7,7 13,7 13,6 "></polygon>
            </svg>
            New Course
          </span>
        </Link>
      </div>
    </main>
  );
};

export default Courses;
