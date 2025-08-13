import { Outlet } from 'react-router-dom';

const SETTING = () => {
  return (
    <div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default SETTING;
