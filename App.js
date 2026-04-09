import React, { useState } from "react";
import API from "./api";

function App() {
  const [html, setHtml] = useState("");
  const [data, setData] = useState([]);

  const sendHtml = async () => {
    const res = await API.post("/parse", { html });
    setData(res.data.headings);
  };

  return (
    <div>
      <h2>HTML Tool</h2>

      <textarea
        placeholder="Paste HTML here"
        onChange={(e) => setHtml(e.target.value)}
      />

      <button onClick={sendHtml}>Send</button>

      <h3>Headings:</h3>
      <ul>
        {data.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;