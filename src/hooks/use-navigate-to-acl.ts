import { useNavigate } from 'react-router-dom';
import { useAccess } from 'src/layouts/acl';

export const useNavigateToACL = () => {
  const { acl } = useAccess();
  const navigate = useNavigate();

  const navigateToACL = () => {
    if (acl?.router_link) {
      navigate(acl.router_link);
    }
  };

  return navigateToACL;
};
