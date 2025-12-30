import { Route, Routes } from 'react-router-dom';
import './App.css';
import { ToastContainer } from 'react-toastify';

import Landing from './Pages/Landing';
import Home from './Pages/Home';
import Auth from './Pages/Auth';
import Adminlogin from './Admin/Adminlogin';
import AdminDashboard from './Admin/AdminDashboard';
import Add from './Admin/Add';
import Edit from './Admin/Edit';
import Adminorder from './Admin/Adminorder';



function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        closeOnClick={false}
        theme="colored"
      />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth insideRegister={true} />} />
        <Route path="/Adminlogin" element={<Adminlogin />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/Editbook" element={<Edit />} />
        <Route path="/Addbook" element={<Add />} />
        <Route path="/adminorder" element={<Adminorder />} />
       
      </Routes>
    </>
  );
}

export default App;
