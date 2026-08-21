import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Landing';
import Events from '../pages/Events';
import VSCX from '../pages/VersusCX';

const Router = () => {
  return (
    <Routes>
      <Route exact path="/" component={Home} />
      <Route path="/Events" component={Events} />
      <Route path="/VersusCX" component={VSCX} />
    </Routes>
  );
};

export default Router;