import React from 'react'
import { useAuth } from './AuthProvider'
import { Navigate } from 'react-router-dom';

const ProtectedRoutes = ({children}) => {
    const{isAuthenticated} =useAuth();
  if(!isAuthenticated){
    return <Navigate to="/login"/>
  }else{
    return children;
  }
}

export default ProtectedRoutes