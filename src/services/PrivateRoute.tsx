import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { get_token } from './Auth';

const PrivateRoute = () => {
  const token = get_token();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;