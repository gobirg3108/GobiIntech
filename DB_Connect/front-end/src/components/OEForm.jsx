import { useState } from "react";
import { createOE } from "../api";

const OEForm = ({ onAdded }) => {
  const [form, setForm] = useState({ OE_Id: "", name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createOE(form);
      setForm({ OE_Id: "", name: "", email: "" });
      onAdded();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded mb-4">
      <h2 className="text-lg font-bold mb-2">Add OE Engineer</h2>
      <input
        type="number"
        name="OE_Id"
        placeholder="OE Id"
        value={form.OE_Id}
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
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        Add OE
      </button>
    </form>
  );
};

export default OEForm;
