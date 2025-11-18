import { Route ,Routes } from "react-router-dom";
import React from 'react'
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import DashboardLayout from "../pages/dashboard/Dashboard";
import ProtectedRoute from "../components/ProtectedRoutes";

export default function AppRoutes() {
  return (
   <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
        path="/"
        
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      />
   </Routes>
  )
}
