// import { BrowserRouter } from 'react-router-dom';
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <BrowserRouter>
//   <App />
//   </BrowserRouter>
//   // <React.StrictMode>
//   //   <App />
//   // </React.StrictMode>
// );
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Your main App component
import { BrowserRouter as Router } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Router>
    <App />
  </Router>
);