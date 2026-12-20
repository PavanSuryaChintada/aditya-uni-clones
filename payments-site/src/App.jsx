import { useState } from 'react'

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
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Secure Payment</span>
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
                <span>Credit/Debit Card</span>
              </label>
              <label className="method-card">
                <input type="radio" name="payment" />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3v3M8 6h8l-1 4H9Z"/></svg>
                <span>Net Banking</span>
              </label>
              <label className="method-card">
                <input type="radio" name="payment" />
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>
                <span>UPI</span>
              </label>
            </div>
          </div>

          <button className="btn-pay">Pay ₹{total.toLocaleString()}</button>

          <div className="card-footer">
            <p style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'0.4rem'}}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> All transactions are secure and encrypted</p>
            <p>Need help? Contact: payments@adityauniversity.in</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
