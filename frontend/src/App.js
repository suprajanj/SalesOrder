import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SalesOrder from "./pages/SalesOrder";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sales-order" element={<SalesOrder />} />
          <Route path="/sales-order/:orderId" element={<SalesOrder />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
