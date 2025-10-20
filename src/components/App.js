import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import '../assets/styles/App.css';
import Signup from './pages/Signup';
import Init from './pages/Init';
import Admin from './pages/Admin';

function App() {
  return (
    <Routes>
      <Route
          path="/admin"
          element={<Admin />}
      />
      <Route
          path="/login"
          element={<Login />}
      />
      <Route
          path="/init"
          element={<Init />}
      />
      <Route
          path="/"
          element={<Signup />}
      />
    </Routes>
  );
}

export default App;
