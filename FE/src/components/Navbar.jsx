import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Container</Link>
      <Link to="/hoc">HOC</Link>
      <Link to="/render-props">Render Props</Link>
      <Link to="/compound">Compound</Link>
      <Link to="/custom-hooks">Custom Hooks</Link>
      <Link to="/conditional">Conditional</Link> {/* New page */}
    </nav>
  );
};

export default Navbar;
