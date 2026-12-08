import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export function StoreLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="flex-grow-1">
        {children || <Outlet />}
      </div>
      <Footer />
    </div>
  );
}

export default StoreLayout;
