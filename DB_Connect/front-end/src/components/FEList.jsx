import { useEffect, useState } from "react";
import { fetchFEs } from "../api";

const FEList = () => {
  const [fes, setFEs] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetchFEs();
      setFEs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>FE Engineers</h2>
      <ul>
        {fes.map((fe) => (
          <li key={fe.FE_Id}>
            {fe.name} ({fe.email}) - {fe.field} [OE_Id: {fe.OE_Id}]
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FEList;
