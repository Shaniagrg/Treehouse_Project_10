import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Courses from "./components/Courses";
import CourseDetail from "./components/CourseDetail";
import UserSignIn from "./components/UserSignIn";
import UserSignUp from "./components/UserSignUp";
import CreateCourse from "./components/CreateCourse";

const App = () => {
  return (
    //BrowserRouter enables client side navigation
    <BrowserRouter>
      {/*Header appears on every route */}
      <Header />
      {/*Routes decides which page component to display*/}
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/signin" element={<UserSignIn />} />
        <Route path="/signup" element={<UserSignUp />} />
        <Route path="/courses/create" element={<CreateCourse />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
