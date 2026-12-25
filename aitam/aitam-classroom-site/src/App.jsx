import { useEffect, useState } from 'react'
import {
  Building2,
  CheckCircle2,
  Loader2,
  Lock,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { supabase } from './lib/supabase'

const FALLBACK_ROOMS = [
  { room_code: 'B-201', block_name: 'B Block (CSE)', room_type: 'Smart Classroom', capacity: 72, status: 'Available' },
  { room_code: 'C-104', block_name: 'C Block (ECE)', room_type: 'Seminar Hall', capacity: 140, status: 'Occupied' },
  { room_code: 'D-305', block_name: 'D Block (EEE)', room_type: 'Digital Lab', capacity: 64, status: 'Available' },
  { room_code: 'A-112', block_name: 'A Block (Main)', room_type: 'Conference Room', capacity: 40, status: 'Available' },
]

export default function App() {
  const [userId, setUserId] = useState('')
  const [rooms, setRooms] = useState(FALLBACK_ROOMS)
  // 'about' | 'contact' | 'portal' | null
  const [modal, setModal] = useState(null)

  // Contact inquiry form (Supabase classroom_inquiries)
  const [contact, setContact] = useState({ full_name: '', email: '', department: 'CSE', message: '' })
  const [cBusy, setCBusy] = useState(false)
  const [cRef, setCRef] = useState('')
  const [cErr, setCErr] = useState('')

  // Room booking form inside safe demo dashboard (Supabase classroom_bookings)
  const [book, setBook] = useState({
    requester_name: '',
    department: 'CSE',
    email: '',
    room_code: 'B-201',
    booking_date: '2026-01-12',
    time_slot: '09:30 AM – 11:00 AM',
    purpose: '',
  })
  const [bBusy, setBBusy] = useState(false)
  const [bRef, setBRef] = useState('')
  const [bErr, setBErr] = useState('')

  useEffect(() => {
    let cancelled = false
    supabase
      .from('classroom_rooms')
      .select('*')
      .then(({ data }) => {
        if (!cancelled && data?.length) setRooms(data)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  // SAFE DEMO LOGIN: clears ID locally, never transmits or stores credentials
  const handleLogin = (e) => {
    e.preventDefault()
    setUserId('')
    setBRef('')
    setBErr('')
    setModal('portal')
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setCErr('')
    setCBusy(true)
    try {
      const ref = `CRQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('classroom_inquiries').insert({
        ticket_ref: ref,
        full_name: contact.full_name.trim(),
        email: contact.email.trim(),
        department: contact.department,
        message: contact.message.trim(),
      })
      if (error) throw error
      setCRef(ref)
      setContact({ full_name: '', email: '', department: 'CSE', message: '' })
    } catch (err) {
      setCErr(err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.')
    } finally {
      setCBusy(false)
    }
  }

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    setBErr('')
    setBBusy(true)
    try {
      const ref = `CRM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('classroom_bookings').insert({
        booking_ref: ref,
        requester_name: book.requester_name.trim(),
        department: book.department,
        email: book.email.trim(),
        room_code: book.room_code,
        booking_date: book.booking_date,
        time_slot: book.time_slot,
        purpose: book.purpose.trim(),
      })
      if (error) throw error
      setBRef(ref)
      setBook({ ...book, requester_name: '', email: '', purpose: '' })
    } catch (err) {
      setBErr(err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.')
    } finally {
      setBBusy(false)
    }
  }

  return (
    <div className="cr-page">
      {/* 1. EXACT BLUE GRADIENT HEADER */}
      <header className="cr-header">
        <h1 className="cr-header-title">
          🚀 Welcome to AITAM Digital Room Management Portal — Smart, Fast, and Reliable!
        </h1>
        <div className="cr-header-btns">
          <button type="button" onClick={() => setModal('about')}>
            About
          </button>
          <button
            type="button"
            onClick={() => {
              setCRef('')
              setCErr('')
              setModal('contact')
            }}
          >
            Contact
          </button>
        </div>
      </header>

      {/* 2. BLURRED CAMPUS BACKGROUND + CENTERED LOGIN CARD */}
      <main className="cr-main">
        <div className="cr-bg-img" aria-hidden="true" />
        <div className="cr-login-card">
          <img
            src="/images/aitam-logo-card.png"
            alt="AITAM — Aditya Institute of Technology and Management"
            className="cr-card-logo"
          />
          <h2 className="cr-card-title">Student Login</h2>

          <form onSubmit={handleLogin} className="cr-login-form">
            <div className="cr-input-group">
              <span className="cr-input-icon" aria-hidden="true">
                <User size={16} />
              </span>
              <input
                type="text"
                placeholder="User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                aria-label="User ID"
              />
            </div>

            <button type="submit" className="cr-btn-login">
              Login
            </button>
          </form>
        </div>
      </main>

      {/* 3. EXACT BLUE GRADIENT FOOTER */}
      <footer className="cr-footer">
        <p>
          Developed by{' '}
          <a
            href="https://classroom.adityatekkali.edu.in"
            target="_blank"
            rel="noreferrer"
          >
            Department of Computer Science and Engineering, AITAM
          </a>
        </p>
        <p>© 2026 All rights reserved.</p>
      </footer>

      {/* ABOUT MODAL */}
      {modal === 'about' && (
        <div className="cr-modal-backdrop" onClick={() => setModal(null)}>
          <div className="cr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cr-modal-head">
              <h3>About Digital Room Management</h3>
              <button type="button" onClick={() => setModal(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="cr-modal-body">
              <p>
                The <strong>AITAM Digital Room Management Portal</strong> streamlines smart
                classroom allocation, seminar hall scheduling, and digital lab availability across
                Aditya Institute of Technology and Management, Tekkali.
              </p>
              <div className="cr-room-mini-list">
                {rooms.map((r) => (
                  <div key={r.room_code} className="cr-room-mini">
                    <Building2 size={15} />
                    <strong>{r.room_code}</strong>
                    <span>
                      {r.block_name} · {r.room_type} ({r.capacity})
                    </span>
                    <em className={r.status === 'Available' ? 'st-ok' : 'st-busy'}>{r.status}</em>
                  </div>
                ))}
              </div>
              <button type="button" className="cr-btn-login" onClick={() => setModal(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT MODAL */}
      {modal === 'contact' && (
        <div className="cr-modal-backdrop" onClick={() => setModal(null)}>
          <div className="cr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cr-modal-head">
              <h3>Contact Support Desk</h3>
              <button type="button" onClick={() => setModal(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="cr-modal-body">
              {cRef ? (
                <div className="cr-ok-box">
                  <CheckCircle2 size={38} className="cr-ok-ico" />
                  <h4>Inquiry Saved!</h4>
                  <p>
                    Ticket Ref: <strong>{cRef}</strong>
                  </p>
                  <button type="button" className="cr-btn-login" onClick={() => setModal(null)}>
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="cr-modal-form">
                  {cErr && <div className="cr-err">{cErr}</div>}
                  <label>
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      value={contact.full_name}
                      onChange={(e) => setContact({ ...contact, full_name: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Email *</span>
                    <input
                      type="email"
                      required
                      value={contact.email}
                      onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Department</span>
                    <select
                      value={contact.department}
                      onChange={(e) => setContact({ ...contact, department: e.target.value })}
                    >
                      <option>CSE</option>
                      <option>ECE</option>
                      <option>EEE</option>
                      <option>ME</option>
                      <option>CIVIL</option>
                      <option>IT</option>
                      <option>CSM</option>
                    </select>
                  </label>
                  <label>
                    <span>Message *</span>
                    <textarea
                      rows={3}
                      required
                      value={contact.message}
                      onChange={(e) => setContact({ ...contact, message: e.target.value })}
                    />
                  </label>
                  <button type="submit" className="cr-btn-login" disabled={cBusy}>
                    {cBusy ? <Loader2 size={15} className="spin" /> : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SAFE DEMO ROOM PORTAL (opened after User ID cleared locally) */}
      {modal === 'portal' && (
        <div className="cr-modal-backdrop" onClick={() => setModal(null)}>
          <div className="cr-modal cr-modal-wide" onClick={(e) => e.stopPropagation()}>
            <div className="cr-modal-head">
              <h3>
                <Lock size={16} /> Digital Room Demo Workspace
              </h3>
              <button type="button" onClick={() => setModal(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="cr-modal-body">
              <div className="cr-safe-banner">
                <ShieldCheck size={17} />
                <span>
                  Phishing-awareness demo: your User ID was cleared locally and{' '}
                  <strong>never stored or transmitted</strong>. You can preview a non-sensitive room
                  booking request below (synced to Supabase <code>classroom_bookings</code>).
                </span>
              </div>

              {bRef ? (
                <div className="cr-ok-box">
                  <CheckCircle2 size={38} className="cr-ok-ico" />
                  <h4>Room Request Saved!</h4>
                  <p>
                    Booking Reference: <strong>{bRef}</strong>
                  </p>
                  <button type="button" className="cr-btn-login" onClick={() => setModal(null)}>
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="cr-modal-form">
                  {bErr && <div className="cr-err">{bErr}</div>}
                  <div className="cr-r2">
                    <label>
                      <span>Requester Name *</span>
                      <input
                        type="text"
                        required
                        value={book.requester_name}
                        onChange={(e) => setBook({ ...book, requester_name: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Email *</span>
                      <input
                        type="email"
                        required
                        value={book.email}
                        onChange={(e) => setBook({ ...book, email: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="cr-r3">
                    <label>
                      <span>Room *</span>
                      <select
                        value={book.room_code}
                        onChange={(e) => setBook({ ...book, room_code: e.target.value })}
                      >
                        {rooms.map((r) => (
                          <option key={r.room_code} value={r.room_code}>
                            {r.room_code} — {r.room_type}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Date *</span>
                      <input
                        type="date"
                        required
                        value={book.booking_date}
                        onChange={(e) => setBook({ ...book, booking_date: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Slot *</span>
                      <select
                        value={book.time_slot}
                        onChange={(e) => setBook({ ...book, time_slot: e.target.value })}
                      >
                        <option>09:30 AM – 11:00 AM</option>
                        <option>11:15 AM – 12:45 PM</option>
                        <option>02:00 PM – 03:30 PM</option>
                        <option>03:45 PM – 05:00 PM</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    <span>Purpose *</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g., AR23 Lab Review / Guest Lecture"
                      value={book.purpose}
                      onChange={(e) => setBook({ ...book, purpose: e.target.value })}
                    />
                  </label>
                  <button type="submit" className="cr-btn-login" disabled={bBusy}>
                    {bBusy ? <Loader2 size={15} className="spin" /> : 'Submit Room Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
