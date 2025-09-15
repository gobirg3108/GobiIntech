import { useEffect, useState } from "react";
import axios from "axios";

const FE_API = "http://localhost:5000/fedata";

function OEList() {
  const [fe, setFe] = useState([]);

  //Fetch FE Data

  const fetchFe = async () => {
    try {
      const res = await axios.get(FE_API);
      setFe(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchFe();
  }, []);
  return (
    <div>
      <h1>FE LIST</h1>
      <ul>
        {fe.map((fes) => (
          <li key={fes.FE_Id}>{fes.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default OEList;
