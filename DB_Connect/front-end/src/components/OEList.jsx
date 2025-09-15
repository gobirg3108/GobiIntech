import { useEffect, useState } from "react";
import { fetchOEsWithFEs } from "../api";

const OEList = () => {
  const [oes, setOEs] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetchOEsWithFEs();
      setOEs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">OE Engineers with FEs</h2>
      {oes.map((oe) => (
        <div key={oe.OE_Id} className="border rounded p-3 mb-3 shadow">
          <h3 className="text-lg font-semibold">{oe.name} ({oe.email})</h3>
          <ul className="ml-5 mt-2 list-disc">
            {oe.FEs.length > 0 ? (
              oe.FEs.map((fe) => (
                <li key={fe.FE_Id}>
                  {fe.name} - {fe.email} ({fe.field})
                </li>
              ))
            ) : (
              <li>No FE engineers assigned</li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default OEList;
