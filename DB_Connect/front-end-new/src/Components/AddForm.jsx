import { useState } from "react";
import axios from "axios";

const OE_API = "http://localhost:5000/oedata";
const FE_API = "http://localhost:5000/fedata";

function AddForm() {
  const [engineerType, setEngineerType] = useState("");
  const [form, setForm] = useState({
    name: "",
    email:""
  })

  return (
    <>
      <form>
        <label>
          Choose Engineer :{" "}
          <select
            value={engineerType}
            onChange={(e) => setEngineerType(e.target.value)}
          >
            <option value="">Select</option>
            <option value="office">Office Engineer</option>
            <option value="field">Field Engineer</option>
          </select>
        </label>
        <br />

        {/* Common Fields */}
        <label>
          Name: <input type="text" placeholder="Name" name="name" />
        </label>
        <br />
        <label>
          Email: <input type="text" placeholder="Email" name="email" />
        </label>
        <br />

        {/* Conditional Fields */}
        {engineerType === "office" && (
          <>
            <label>
              Office Engineer ID:{" "}
              <input type="number" name="oeid" placeholder="Enter ID" />
            </label>
            <br />
          </>
        )}

        {engineerType === "field" && (
          <>
            <label>
              Expertice :{" "}
              <input
                type="number"
                name="feid"
                placeholder="Ex: FSD Developer"
              />
            </label>
            <br />
            <label>
              Field Engineer ID:{" "}
              <input type="number" name="feid" placeholder="Enter ID" />
            </label>
            <br />
            <label>
              Linked OE ID:{" "}
              <input type="number" name="oeid" placeholder="OE Reference" />
            </label>
            <br />
          </>
        )}

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default AddForm;
