
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount.trim() || !rate.trim() || !tenure.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      setError("Please enter valid loan details.");
      return;
    }

    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({ emi, totalInterest, totalPayment });
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="app">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payments easily.</p>

        <form onSubmit={calculateEMI}>
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            min="1"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter interest rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />

          <label>Loan Tenure (Years)</label>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Enter tenure in years"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />

          {error && <div className="error">{error}</div>}

          <button type="submit">Calculate EMI</button>
        </form>

        {result && (
          <div className="results">
            <h2>Loan Summary</h2>

            <div className="result-item">
              <span>Monthly EMI</span>
              <strong>{formatCurrency(result.emi)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatCurrency(result.totalInterest)}</strong>
            </div>

            <div className="result-item">
              <span>Total Payment</span>
              <strong>{formatCurrency(result.totalPayment)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
