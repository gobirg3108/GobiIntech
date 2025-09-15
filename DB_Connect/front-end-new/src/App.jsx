import Home from "./Components/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import AddForm from "./Components/AddForm";
import OEList from "./Components/OEList";
import FEList from './Components/FEList'
function App() {
  return (
    <>
      <Router>
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/add" element={<AddForm />}></Route>
            <Route path="/oe-list" element={<OEList />}></Route>
            <Route path="/fe-list" element={<FEList />}></Route>
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
