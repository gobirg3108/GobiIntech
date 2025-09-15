import React from "react";

function User({ count, setCount, name, age }) {
  const handleIncrease = () => {
    setCount(count++);
  };
  return (
    <>
      <h1>Count:{count}</h1>
      <button onClick={handleIncrease}>Increase</button>
      <h2>Name : {`Hii My Name is ${name} and I m ${age}`}</h2>
    </>
  );
}

export default User;
