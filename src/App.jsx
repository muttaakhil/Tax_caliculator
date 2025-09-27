import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [baseTariff, setBaseTariff] = useState("");
  const [advance, setAdvance] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [customerId, setCustomerId] = useState("");

  const [totalTax, setTotalTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [finalBill, setFinalBill] = useState(0);
  const [fine, setFine] = useState(0);

  // ✅ Corrected function name + variable usage
  const calculateTax = () => {
    const base = parseFloat(baseTariff) ;
    const adv = parseFloat(advance) ;

    const houseTax = 0.1 * base;
    const drainageTax = 0.06 * (base + houseTax);
    const maintenanceTax = 0.05 * base;

    const total = base + houseTax + drainageTax + maintenanceTax - adv;

    setTotalTax(total);
    setFinalBill(total);
    setDiscount(0);
    setFine(0);
  };

  const checkDiscount = () => {
    let discountPercent = 0;
    if (totalTax >= 100 && totalTax <= 4000) {
      discountPercent = 5;
    } else if (totalTax >= 4001 && totalTax <= 5000) {
      discountPercent = 10;
    } else if (totalTax >= 5001 && totalTax <= 6000) {
      discountPercent = 12;
    } else if (totalTax >= 6001 && totalTax <= 7000) {
      discountPercent = 14;
    }

    const disc = (discountPercent / 100) * totalTax;
    setDiscount(disc);
    setFinalBill(totalTax - disc);
  };

  const checkPayment = () => {
    const payDate = new Date(paymentDate);
    const last = new Date(lastDate);

    if (last > payDate) {
      alert("Last date must be earlier than Payment date!");
      return;
    }

    const diffDays = Math.floor((payDate - last) / (1000 * 60 * 60 * 24));
    let finePercent = 0;

    if (diffDays < 30) {
      finePercent = 10;
    } else if (diffDays >= 31 && diffDays <= 60) {
      finePercent = 15;
    } else if (diffDays > 60) {
      finePercent = 25;
    }

    const fineAmount = (finePercent / 100) * finalBill;
    setFine(fineAmount);
    setFinalBill(finalBill + fineAmount);
  };

  return (
    <div style={{ maxWidth: "1000px"  }}>
      <h2>Corporation Tax Bill Calculator</h2>

      <label>Customer ID: </label>
      <input
        type="text"
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
      /><br /><br />

      <label>Base Tariff: </label>
      <input
        type="number"
        value={baseTariff}
        onChange={(e) => setBaseTariff(e.target.value)}
      /><br /><br />

      <label>Advance Amount: </label>
      <input
        type="number"
        value={advance}
        onChange={(e) => setAdvance(e.target.value)}
      /><br /><br />

      <label>Date of Payment: </label>
      <input
        type="date"
        value={paymentDate}
        onChange={(e) => setPaymentDate(e.target.value)}
      /><br /><br />

      <label>Last Date of Payment: </label>
      <input
        type="date"
        value={lastDate}
        onChange={(e) => setLastDate(e.target.value)}
      /><br /><br />

      <button onClick={calculateTax}>Calculate Tax</button>
      <button onClick={checkDiscount}>Check Discount</button>
      <button onClick={checkPayment}>Check Payment</button>

      <h3>Results:</h3>
      <p>Total Tax (before discount/fine): {totalTax.toFixed(2)}</p>
      <p>Discount Applied: {discount.toFixed(2)}</p>
      <p>Fine Applied: {fine.toFixed(2)}</p>
      <p><b>Final Bill Amount: {finalBill.toFixed(2)}</b></p>
    </div>
  );
}

export default App;
