import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Login from './pages/Login';
import Sign_Up from './pages/Sign_Up';
import Update from './pages/Update';
import Save from './pages/Save';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route path='/home' element={<Home />} />
      <Route path='/signup' element={<Sign_Up />} />
      <Route path='/login' element={<Login />} />
      <Route path='/update' element={<Update />} />
      <Route path='/save' element={<Save />} />
    </Routes>
  );
}

export default App;
