import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div style={{ backgroundColor: color, height: "100vh" }}>
      <h1>Background Changer</h1>

      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("yellow")}>Yellow</button>
      <button onClick={() => setColor("blue")}>Blue</button>
    </div>
  );
}

export default App;