import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/profile.css';
import Navbar from './Navbar';
import Footer from './Footer';
import ProposalPicker from './ProposalPicker';
import { Analytics } from '@vercel/analytics/react';

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  // A new page starts at the top; a #section link keeps its place.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return (
    <div className="site">
      <Navbar />
      <main>{children}</main>
      <Footer />
      {pathname !== '/' && <ProposalPicker />}
      <Analytics />
    </div>
  );
};

export default Layout;
