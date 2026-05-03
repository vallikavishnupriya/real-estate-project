import { useState } from "react";

function MortgageCalculator() {
    const [loan, setLoan] = useState("");
    const [rate, setRate] = useState("");
    const [years, setYears] = useState("");
    const [emi, setEmi] = useState(null);

    const calculateEMI = () => {
        const P = parseFloat(loan);
        const r = parseFloat(rate) / 12 / 100;
        const n = parseFloat(years) * 12;

        if (!P || !r || !n) {
            alert("Please fill all fields");
            return;
        }

        const emiValue =
            (P * r * Math.pow(1 + r, n)) /
            (Math.pow(1 + r, n) - 1);

        setEmi(emiValue.toFixed(2));
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mortgage Calculator</h2>

            <input
                type="number"
                placeholder="Loan Amount"
                value={loan}
                onChange={(e) => setLoan(e.target.value)}
            /><br /><br />

            <input
                type="number"
                placeholder="Interest Rate (%)"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
            /><br /><br />

            <input
                type="number"
                placeholder="Years"
                value={years}
                onChange={(e) => setYears(e.target.value)}
            /><br /><br />

            <button onClick={calculateEMI}>
                Calculate EMI
            </button>

            <h3 style={{ marginTop: "20px" }}>
                Monthly EMI: {emi ? `₹ ${emi}` : ""}
            </h3>
        </div>
    );
}

export default MortgageCalculator;