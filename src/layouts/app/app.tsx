import './App.scss';
import { Header } from '../../components/header/header';
import Sidebar from 'src/components/sidebar/sidebar';
import { Outlet } from 'react-router-dom';
import ErrorDialog from 'src/components/error-dialog/error-dialog';

function App() {
  return (
    <div className="main-app">
      <Header />
      <Sidebar />
      <div className="main-content">
        <Outlet />
      </div>
      <ErrorDialog />
    </div>
  );
}

export default App;
