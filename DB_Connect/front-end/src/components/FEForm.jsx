import { useState } from "react";
import { createFE } from "../api";

const FEForm = ({ onAdded }) => {
  const [form, setForm] = useState({
    FE_Id: "",
    name: "",
    email: "",
    field: "",
    OE_Id: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFE(form);
      setForm({ FE_Id: "", name: "", email: "", field: "", OE_Id: "" });
      onAdded();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded mb-4">
      <h2 className="text-lg font-bold mb-2">Add FE Engineer</h2>
      <input
        type="number"
        name="FE_Id"
        placeholder="FE Id"
        value={form.FE_Id}
        onChange={handleChange}
        className="border p-1 mr-2"
        required
      />
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="border p-1 mr-2"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border p-1 mr-2"
        required
      />
      <input
        type="text"
        name="field"
        placeholder="Field"
        value={form.field}
        onChange={handleChange}
        className="border p-1 mr-2"
      />
      <input
        type="number"
        name="OE_Id"
        placeholder="OE Id (belongs to)"
        value={form.OE_Id}
        onChange={handleChange}
        className="border p-1 mr-2"
        required
      />
      <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded">
        Add FE
      </button>
    </form>
  );
};

export default FEForm;
