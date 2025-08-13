import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import { Navigate } from 'react-router-dom';

interface IPrivateRoute {
  redirectRoute?: string;
  children: JSX.Element;
}

export function PrivateRoute({ redirectRoute = '/login', children }: IPrivateRoute): JSX.Element {
  const isAuthenticated = useSelector<RootState>((state) => state.auth.token);

  if (!isAuthenticated) return <Navigate to={redirectRoute} />;

  return children;
}
