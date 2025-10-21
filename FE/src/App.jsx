import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import ContainerPatternPage from './pages/ContainerPatternPage';
import HOCPatternPage from './pages/HOCPatternPage';
import RenderPropsPage from './pages/RenderPropsPage';
import CompoundPatternPage from './pages/CompoundPatternPage';
import CustomHooksPage from './pages/CustomHooksPage';
import ConditionalRenderingPage from './pages/ConditionalRenderingPage'; // New page

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ContainerPatternPage />} />
        <Route path="/hoc" element={<HOCPatternPage />} />
        <Route path="/render-props" element={<RenderPropsPage />} />
        <Route path="/compound" element={<CompoundPatternPage />} />
        <Route path="/custom-hooks" element={<CustomHooksPage />} />
        <Route path="/conditional" element={<ConditionalRenderingPage />} /> {/* New route */}
      </Routes>
    </Router>
  );
};

export default App;
