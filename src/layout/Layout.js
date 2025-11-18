import React from "react";


const Layout = ({ children }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      

      <div style={{ display: "flex", flex: 1 }}>
        

        <main style={{ flex: 1, padding: "20px", background: "#f9f9f9" }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
