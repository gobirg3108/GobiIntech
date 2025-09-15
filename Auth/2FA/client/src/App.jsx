import { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function App() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [verify, setVerify] = useState(null);

  const handleGenerate = async () => {
    try {
      const res = await axios.post(`${API}/generate`, { email });
      setQrCode(res.data.qr); // ✅ backend sends { qr }
      alert("QR Generated 🤪");
    } catch (err) {
      console.error(err);
    }
  };

  const handleToken = async () => {
    try {
      const res = await axios.post(`${API}/verify`, { email, token });
      setVerify(res.data.verified); // ✅ backend sends { verified }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <h1>WELCOME TO 2FA</h1>
      <div>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <button onClick={handleGenerate}>Generate QR Code</button>

        {qrCode && (
          <>
            <h4>Scan this QR code</h4>
            <img src={qrCode} alt="QR Code" />
          </>
        )}

        <div>
          <input
            type="text"
            placeholder="Enter OTP"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
          <button onClick={handleToken}>Verify OTP</button>
        </div>

        {verify !== null && (
          <h3>
            {verify === true
              ? "OTP Verified Successfully 🦾"
              : "Invalid OTP 🥵"}
          </h3>
        )}
      </div>
    </>
  );
}

export default App;
