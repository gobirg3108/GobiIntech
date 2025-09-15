import OEForm from "./OEForm";
import FEForm from "./FEForm";
import { useState } from "react";

const AddForm = () => {
  const [refresh, setRefresh] = useState(false);

  const handleAdded = () => {
    setRefresh(!refresh); // trigger re-render
  };

  return (
    <div>
      <h1>Add Engineers</h1>
      <OEForm onAdded={handleAdded} />
      <FEForm onAdded={handleAdded} />
    </div>
  );
};

export default AddForm;
