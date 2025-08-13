import { Outlet } from 'react-router-dom';

const CMS = () => {
  return (
    <div>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default CMS;
