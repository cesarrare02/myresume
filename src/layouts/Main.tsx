import React from 'react';
import Navbar from '../components/Navbar';

interface MainProps {
  children: React.ReactNode;
}

const Main: React.FC<MainProps> = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="container d-flex">{children}</main>
    </>
  );
};

export default Main;
