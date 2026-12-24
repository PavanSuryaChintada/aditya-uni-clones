import { useState, useEffect, useRef } from 'react'
import { X, Send, UserPlus } from 'lucide-react'
import { supabase, getOrCreateChatSessionKey } from '../lib/supabase'
import { ChatbotIconMark } from './BrandAssets'

const QUICK_PROMPTS = [
  'How do I apply?',
  'NAAC grade & ranking',
  'Campus location',
  'Scholarships available',
  'Hostel & transport',
]

export function ChatbotWidget({ faqs = [], onOpenApply, onNotify }) {
  const [open, setOpen] = useState(false)
  const [showLead, setShowLead] = useState(false)
  const [input, setInput] = useState('')
  const [sessionReady, setSessionReady] = useState(false)
  const [sessionKey] = useState(() => getOrCreateChatSessionKey())
  const [lead, setLead] = useState({ name: '', email: '', phone: '' })
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      message:
        'Hi! Welcome to Aditya University. Ask me about admissions, NAAC accreditation, scholarships, programs, hostels, or campus visits.',
    },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!open || sessionReady) return
    ;(async () => {
      try {
        await supabase
          .from('chat_sessions')
          .upsert({ session_key: sessionKey }, { onConflict: 'session_key' })
        const { data } = await supabase
          .from('chat_messages')
          .select('id, sender, message')
          .eq('session_key', sessionKey)
          .order('created_at', { ascending: true })
          .limit(30)
        if (data && data.length) {
          setMessages(data)
        }
        setSessionReady(true)
      } catch {
        setSessionReady(true)
      }
    })()
  }, [open, sessionReady, sessionKey])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const getAnswer = (text) => {
    const q = text.toLowerCase()
    const match = faqs.find(
      (f) =>
        (f.keywords || []).some((kw) => q.includes(kw.toLowerCase())) ||
        f.question.toLowerCase().includes(q)
    )
    if (match) return match.answer
    if (q.includes('fee') || q.includes('tuition')) {
      return 'Annual tuition varies by program (UG from ₹1.15L–₹2.10L, PG from ₹1.30L–₹1.85L, Ph.D. ₹75k). Scholarships up to 100% are available via ASAT & merit scores!'
    }
    if (q.includes('program') || q.includes('course') || q.includes('b.tech')) {
      return 'We offer multidisciplinary UG, PG, Ph.D., and Executive programs across Engineering, Computing, Business, Sciences, and Pharmacy. Open the Programs tab to browse & enquire!'
    }
    return 'Thanks for your question! Our Admissions Cell can assist you directly at +91 9989 776661 or info@adityauniversity.in. You can also share your contact details below for a quick callback.'
  }

  const sendMessage = async (rawText) => {
    const text = rawText.trim()
    if (!text) return
    setInput('')

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', message: text }
    const botReply = getAnswer(text)
    const botMsg = { id: `b-${Date.now() + 1}`, sender: 'bot', message: botReply }

    setMessages((prev) => [...prev, userMsg, botMsg])

    try {
      await supabase
        .from('chat_sessions')
        .upsert({ session_key: sessionKey, updated_at: new Date().toISOString() }, { onConflict: 'session_key' })
      await supabase.from('chat_messages').insert([
        { session_key: sessionKey, sender: 'user', message: text },
        { session_key: sessionKey, sender: 'bot', message: botReply },
      ])
    } catch {
      // silent fallback keeps UI smooth
    }
  }

  const saveLead = async (e) => {
    e.preventDefault()
    try {
      await supabase.from('chat_sessions').upsert(
        {
          session_key: sessionKey,
          visitor_name: lead.name,
          visitor_email: lead.email,
          visitor_phone: lead.phone,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'session_key' }
      )
      setShowLead(false)
      setMessages((prev) => [
        ...prev,
        {
          id: `b-lead-${Date.now()}`,
          sender: 'bot',
          message: `Thank you, ${lead.name}! Your contact details are saved in our database and an advisor will reach out soon.`,
        },
      ])
      onNotify?.({ type: 'success', title: 'Contact Saved', message: 'Chat advisor details saved to Supabase.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    }
  }

  return (
    <div className="chatbot-anchor">
      {!open && (
        <button
          type="button"
          className="chatbot-greeting"
          onClick={() => setOpen(true)}
        >
          Hi, How are you today?
        </button>
      )}

      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Aditya University Assistant">
          <div className="chatbot-head">
            <div className="chatbot-head-id">
              <div className="chatbot-head-badge"><ChatbotIconMark /></div>
              <div>
                <strong>Aditya Assistant</strong>
                <span>Online · DB Synced</span>
              </div>
            </div>
            <div className="chatbot-head-actions">
              <button
                type="button"
                title="Share your contact details"
                onClick={() => setShowLead((s) => !s)}
                aria-label="Share contact details"
              >
                <UserPlus size={16} />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={18} />
              </button>
            </div>
          </div>

          {showLead && (
            <form className="chat-lead-form" onSubmit={saveLead}>
              <input type="text" required placeholder="Your Name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
              <input type="email" required placeholder="Email Address" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
              <input type="tel" required placeholder="Phone Number" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
              <button type="submit" className="btn-gold btn-sm">Save Contact</button>
            </form>
          )}

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.sender === 'user' ? 'is-user' : 'is-bot'}`}>
                {m.message}
              </div>
            ))}
          </div>

          <div className="chatbot-chips">
            {QUICK_PROMPTS.map((p) => (
              <button key={p} type="button" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
            <button type="button" className="chip-apply" onClick={() => { setOpen(false); onOpenApply() }}>
              Apply Now
            </button>
          </div>

          <form
            className="chatbot-input-row"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              type="text"
              placeholder="Type your question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Minimize chat assistant' : 'Open Aditya University chat assistant'}
      >
        {open ? <X size={24} /> : <ChatbotIconMark />}
      </button>
    </div>
  )
}
