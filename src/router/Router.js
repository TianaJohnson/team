import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Landing';
// import About from './components/About';
// import Contact from './components/Contact';

const Router = () => {
  return (
    <Routes>
      <Route exact path="/" component={Home} />
      {/* <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} /> */}
    </Routes>
  );
};

export default Router;