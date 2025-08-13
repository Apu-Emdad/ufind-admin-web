import { Outlet } from 'react-router-dom';

const MultiLevelParent = () => {
  return (
    <div>
      <div className="main-content">
        <h1>multi level parent</h1>
        <Outlet />
      </div>
    </div>
  );
};

export default MultiLevelParent;
