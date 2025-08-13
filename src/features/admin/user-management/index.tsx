import { Outlet } from 'react-router-dom';

const UserManagement = () => {
  return (
    <div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default UserManagement;
