
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

// Pages
import About from './About';
import Projects from './Projects';
import Error from './Error';
import Home from './Home';
import Navbar from './Navbar';

const ReactRouterSetup = () => {
  return (
    <Router>
      <Navbar />

      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/projects" component={Projects} />
        <Route path="/about" component={About} />
        <Route component={Error} />
      </Switch>
    </Router>
  );
};

export default ReactRouterSetup;
