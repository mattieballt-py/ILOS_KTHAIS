import React from "react";
import ILOSExplanation from "./components/ILOSExplanation";


function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>ILOS 2016 k.pettersen paper explanation</h1>
      <p>Simple Canvas-based simulation demonstrating how Integral Line-Of-Sight improves path following under ocean current disturbances. For Max, Boss Man KTH AI Society Research team.</p>
      <ILOSExplanation />
    </div>
  );
}

export default App;