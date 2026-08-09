import { useState } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [result, setResult] = useState(83);

  const convert = () => {
    if (from === "USD") {
      setResult(amount * 83);
    } else {
      setResult(amount / 83);
    }
  };

  return (
    <div>
      <h1>Currency Converter</h1>

      <input
        type="number"
        min="1"
        value={amount}
        onChange={(e) => setAmount(Math.max(1, e.target.value))}
      />

      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        <option value="USD">USD</option>
        <option value="INR">INR</option>
      </select>

      <button onClick={convert}>Convert</button>

      <h2>
        {from === "USD" ? "₹" : "$"} {result.toFixed(2)}
      </h2>
    </div>
  );
}

export default App;