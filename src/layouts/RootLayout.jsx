import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RootLayout = () => {
  return (
    <div>
      <section className="mb-6 lg:mb-12">
        <Navbar></Navbar>
      </section>
      <section className="max-w-6xl mx-auto mb-6 lg:mb-12">
        <Outlet></Outlet>
      </section>
      <section>
        <Footer></Footer>
      </section>
    </div>
  );
};

export default RootLayout;
