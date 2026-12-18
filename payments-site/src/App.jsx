import { useState } from 'react'
import './App.css'

function App() {
  const [rollNumber, setRollNumber] = useState('')
  const [invoiceId, setInvoiceId] = useState('')

  const feeItems = [
    { name: 'Tuition Fee - Semester 2', amount: 45000 },
    { name: 'Exam Fee', amount: 3000 },
    { name: 'Library Fee', amount: 1000 },
    { name: 'Lab Fee', amount: 2000 }
  ]

  const total = feeItems.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Aditya University</div>
        <div className="nav-secure">
          <span>🔒 Secure Payment</span>
        </div>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Online Fee Payment</h1>
          <p>Pay your fees securely online</p>
        </header>

        <div className="lookup-section">
          <input
            type="text"
            placeholder="Enter Roll Number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
          />
          <input
            type="text"
            placeholder="Invoice ID (Optional)"
            value={invoiceId}
            onChange={(e) => setInvoiceId(e.target.value)}
          />
          <button className="btn-lookup">Lookup Invoice</button>
        </div>

        <div className="payment-card">
          <div className="card-header">
            <h2>Fee Breakdown</h2>
            <span className="invoice-id">INV-2026-001234</span>
          </div>

          <div className="fee-list">
            {feeItems.map((item, idx) => (
              <div key={idx} className="fee-item">
                <span className="fee-name">{item.name}</span>
                <span className="fee-amount">₹{item.amount.toLocaleString()}</span>
              </div>
            ))}
            <div className="fee-item total">
              <span className="fee-name">Total</span>
              <span className="fee-amount">₹{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="payment-methods">
            <h3>Select Payment Method</h3>
            <div className="method-grid">
              <label className="method-card">
                <input type="radio" name="payment" defaultChecked />
                <span>💳 Credit/Debit Card</span>
              </label>
              <label className="method-card">
                <input type="radio" name="payment" />
                <span>🏦 Net Banking</span>
              </label>
              <label className="method-card">
                <input type="radio" name="payment" />
                <span>📱 UPI</span>
              </label>
            </div>
          </div>

          <button className="btn-pay">Pay ₹{total.toLocaleString()}</button>

          <div className="card-footer">
            <p>🔒 All transactions are secure and encrypted</p>
            <p>Need help? Contact: payments@adityauniversity.in</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
