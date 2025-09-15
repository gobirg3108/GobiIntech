import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddForm from "./components/AddForm";
import OEList from "./components/OEList";
import FEList from "./components/FEList";
import "./index.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="content">
        {currentPage === "home" && <Home />}
        {currentPage === "add" && <AddForm />}
        {currentPage === "oe" && <OEList />}
        {currentPage === "fe" && <FEList />}
      </div>
    </div>
  );
}

export default App;
