import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div>
        <h2>Engineer Portal</h2>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/add">Add</Link>
          </li>
          <li>
            <Link to="oe-list">Office Engineers</Link>
          </li>
          <li>
            <Link to="fe-list">Field Engineers</Link>
          </li>
          <li>
            <Link to="service">Service</Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
