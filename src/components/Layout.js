import React from 'react';

const glassStyle = {
  background: 'rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  color: 'black',
  zIndex: 10,
  position: 'relative', // Important for zIndex to take effect
};

const Layout = ({ children, backgroundImage  }) => {
  return (
    <div className="d-flex flex-column min-vh-100"  style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <header className="text-center py-1" style={glassStyle}>
        <h4>Gender Equality Quiz</h4>
      </header>

      <main className="flex-fill container my-4">
        {children}
      </main>

      <footer className="text-center py-2 mt-auto" style={glassStyle}>
        <small>&copy; 2025 Gender Equality Quiz. All rights reserved by Jaya Agarwal.</small>
      </footer>
    </div>
  );
};

export default Layout;
