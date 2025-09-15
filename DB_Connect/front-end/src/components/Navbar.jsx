const Navbar = ({ currentPage, setCurrentPage }) => {
  return (
    <div className="navbar">
      <h2 className="logo">OE-FE App</h2>
      <ul>
        <li
          className={currentPage === "home" ? "active" : ""}
          onClick={() => setCurrentPage("home")}
        >
          Home
        </li>
        <li
          className={currentPage === "add" ? "active" : ""}
          onClick={() => setCurrentPage("add")}
        >
          Add Form
        </li>
        <li
          className={currentPage === "oe" ? "active" : ""}
          onClick={() => setCurrentPage("oe")}
        >
          OE List
        </li>
        <li
          className={currentPage === "fe" ? "active" : ""}
          onClick={() => setCurrentPage("fe")}
        >
          FE List
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
