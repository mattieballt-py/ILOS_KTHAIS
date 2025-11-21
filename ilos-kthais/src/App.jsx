import React from "react";
import ILOSDemo from "./components/ILOSAnimation";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>ILOS vs LOS AUV Demonstration</h1>
      <p>Simple Canvas-based simulation demonstrating how Integral Line-Of-Sight improves path following under ocean current.</p>

      <ILOSDemo width={900} height={360} />
    </div>
  );
}

export default App;