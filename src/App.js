

import { BrowserRouter as Router, useLocation } from "react-router-dom";
import React from "react";
import Layout from "./layout/Layout";

import "./App.css";
import AppRoutes from "./routes/AppRoutes";


const AppWrapper = () => {
  const location = useLocation();

  
  const noSidebarRoutes = ["/login", "/register"];
  const token = localStorage.getItem("token");

  const showLayout = token && !noSidebarRoutes.includes(location.pathname);

  return (
    <>
      {showLayout ? (
        <Layout>
          <AppRoutes />
        </Layout>
      ) : (
        <AppRoutes />
      )}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
