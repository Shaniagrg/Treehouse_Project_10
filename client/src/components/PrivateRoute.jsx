import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const PrivateRoute = () => {
  const { authUser } = useContext(UserContext);
  const location = useLocation();

  if (!authUser) {
    return <Navigate to="/signin" replace state={{ from: location }} />;
  }
  return <Outlet />;
};
export default PrivateRoute;
