import React from 'react'
import NavbarComp from './components/NavbarComp';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Registration from './pages/Registration';
import Login from './pages/Login';
import ViewEmployee from './pages/ViewEmployee';
import AddEmployee from './pages/AddEmployee';
import UpdateEmployee from './pages/UpdateEmployee';
import ProtectedRoutes from './services/ProtectedRoutes';
import { AuthProvider } from './services/AuthProvider';

const App = () => {
  return (
    <AuthProvider>
    <BrowserRouter>
      <NavbarComp/>
    <ToastContainer/>
      <Routes>
        <Route path='/register' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<ProtectedRoutes><ViewEmployee/></ProtectedRoutes>}/>
        <Route path='/addEmp' element={<ProtectedRoutes><AddEmployee/></ProtectedRoutes>}/>
        <Route path='/updateEmp/:eid' element={<ProtectedRoutes><UpdateEmployee/></ProtectedRoutes>}/>
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App