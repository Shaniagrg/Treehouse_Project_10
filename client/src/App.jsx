import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Courses from "./components/Courses";
import CourseDetail from "./components/CourseDetail";

const App = () => {
  return (
    //BrowserRouter enables client side navigation
    <BrowserRouter>
      {/*Header appears on every route */}
      <Header />
      {/*Routes decides which page component to display*/}
      <Routes>
        <Route path = "/" element={<Courses />}/>
        <Route path = "/courses/:id" element={<CourseDetail />}/>
      </Routes>

    </BrowserRouter>
  )
};

export default App;
