import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Courses from "./components/Courses";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Courses />
    </BrowserRouter>
  )
};

export default App;
