import { useEffect, useState } from "react";
import axios from "axios";

const OE_API = "http://localhost:5000/oedata";

function OEList() {
  const [oe, setOe] = useState([]);

  //Fetch OE Data

  const fetchOe = async () => {
    try {
      const res = await axios.get(OE_API);
      setOe(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOe();
  }, []);
  return (
    <div>
      <h1>OE LIST</h1>
      <ul>
        {oe.map((oes) => (
          <li key={oes.OE_Id}>{oes.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default OEList;
