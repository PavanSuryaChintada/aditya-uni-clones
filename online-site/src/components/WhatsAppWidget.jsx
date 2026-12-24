import { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, ExternalLink, Phone } from 'lucide-react'
import { supabase, getOrCreateOnlineChatSessionKey } from '../lib/supabase'
import { HELPLINE_NUMBER, WHATSAPP_URL } from '../data/fallbackData'

const QUICK_REPLIES = [
  'Fee structure & EMI?',
  'AI Certification details',
  'Eligibility criteria',
  'Weekend class timings',
]

function buildBotReply(text) {
  const q = text.toLowerCase()
  if (q.includes('fee') || q.includes('emi') || q.includes('cost') || q.includes('price')) {
    return 'The 2-year Executive MBA fee is ₹3,50,000 (₹1,75,000/yr). No-cost EMI starts at ₹9,999/month with up to 25% merit or corporate scholarships. Try our interactive EMI Calculator on this page!'
  }
  if (q.includes('ai') || q.includes('suny') || q.includes('cert')) {
    return 'Every Executive MBA learner receives an integrated AI for Business Leaders certification (Python, Power BI & GenAI labs) plus an optional PG Diploma in AI dual credential pathway with SUNY, New York!'
  }
  if (q.includes('eligib') || q.includes('exp') || q.includes('qualif')) {
    return 'You need a recognized Bachelor’s degree in any discipline plus a minimum of 2 years of full-time work experience. Entrepreneurs and founders are welcome to apply.'
  }
  if (q.includes('time') || q.includes('weekend') || q.includes('class') || q.includes('online')) {
    return 'Classes are 100% online with live interactive weekend sessions (Saturdays & Sundays), plus 24/7 recorded LMS access so you never miss work.'
  }
  if (q.includes('spec') || q.includes('finance') || q.includes('hr') || q.includes('marketing')) {
    return 'We offer 8 Executive MBA specializations: Finance & Fintech, Business Analytics & AI, Marketing & Digital Growth, HR & Leadership, Logistics & Supply Chain, Operations, IT & Digital Transformation, and Healthcare Management.'
  }
  return `Thanks for reaching out! Our Senior Counselor can guide you immediately. Call ${HELPLINE_NUMBER}, click "Open WhatsApp" below, or drop your phone number in the Counseling form to receive the brochure.`
}

export function WhatsAppWidget({ isOpen, onToggle, onTrackCta }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      message:
        'Hi! 👋 Welcome to Aditya University Executive MBA Admissions. Ask me about fees, AI certification, specializations, or scholarships!',
    },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const sessionKeyRef = useRef(getOrCreateOnlineChatSessionKey())
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen])

  useEffect(() => {
    if (!isOpen) return
    let active = true
    async function loadHistory() {
      const key = sessionKeyRef.current
      await supabase
        .from('online_chat_sessions')
        .upsert({ session_key: key, updated_at: new Date().toISOString() }, { onConflict: 'session_key' })

      const { data } = await supabase
        .from('online_chat_messages')
        .select('sender, message, created_at')
        .eq('session_key', key)
        .order('created_at', { ascending: true })
        .limit(40)

      if (active && data && data.length > 0) {
        setMessages(data)
      }
    }
    loadHistory()
    return () => {
      active = false
    }
  }, [isOpen])

  async function sendMessage(text) {
    const clean = text.trim()
    if (!clean || sending) return
    setSending(true)
    setInput('')

    const userMsg = { sender: 'user', message: clean }
    const replyText = buildBotReply(clean)
    const botMsg = { sender: 'bot', message: replyText }

    setMessages((prev) => [...prev, userMsg, botMsg])

    try {
      const key = sessionKeyRef.current
      await supabase
        .from('online_chat_sessions')
        .upsert({ session_key: key, updated_at: new Date().toISOString() }, { onConflict: 'session_key' })
      await supabase.from('online_chat_messages').insert([
        { session_key: key, sender: 'user', message: clean },
        { session_key: key, sender: 'bot', message: replyText },
      ])
    } catch {
      // keep chat smooth even offline
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="wa-widget-root">
      {isOpen && (
        <div className="wa-chat-window" role="dialog" aria-label="Aditya University WhatsApp Admissions Chat">
          <div className="wa-chat-header">
            <div className="wa-chat-avatar">
              <MessageCircle size={20} />
              <span className="wa-status-dot" />
            </div>
            <div className="wa-chat-meta">
              <strong>Aditya MBA Admissions</strong>
              <span>Online · Replies instantly</span>
            </div>
            <button
              type="button"
              className="wa-close-btn"
              onClick={onToggle}
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="wa-chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`wa-bubble is-${m.sender}`}>
                {m.message}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="wa-quick-row">
            {QUICK_REPLIES.map((qr) => (
              <button key={qr} type="button" onClick={() => sendMessage(qr)}>
                {qr}
              </button>
            ))}
          </div>

          <form
            className="wa-chat-input"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Chat message"
            />
            <button type="submit" disabled={!input.trim() || sending} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>

          <div className="wa-chat-footer">
            <a
              href={`tel:+91${HELPLINE_NUMBER}`}
              onClick={() => onTrackCta('phone_call', 'wa_widget')}
            >
              <Phone size={13} /> Call {HELPLINE_NUMBER}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => onTrackCta('whatsapp_external', 'wa_widget')}
            >
              Open WhatsApp <ExternalLink size={12} />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="wa-fab"
        onClick={() => {
          onTrackCta('whatsapp_fab', 'floating')
          onToggle()
        }}
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={27} />}
        {!isOpen && <span className="wa-fab-dot" aria-hidden="true" />}
      </button>
    </div>
  )
}
