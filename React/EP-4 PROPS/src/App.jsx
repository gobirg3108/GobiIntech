import React, { useState } from "react";
import User from "./User";
function App() {
  const [count, setCount] = useState("0");
  const userDetails = {
    name: "Gobi",
    age: "23",
  };
  return (
    <>
      <User count={count} setCount={setCount} {...userDetails}/>
    </>
  );
}

export default App;
