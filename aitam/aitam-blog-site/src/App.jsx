import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  PenSquare,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react'
import { supabase, uploadBlogCover } from './lib/supabase'

const FALLBACK_POSTS = [
  {
    id: 'p1',
    slug: 'exam-prep-ar23',
    title: 'Smart Preparation Guide for AR23 Semester Examinations',
    category: 'Exams',
    author_name: 'Academic Cell, AITAM',
    published_label: '18 Dec 2025',
    read_time: '5 min read',
    excerpt:
      'Practical revision timelines, previous paper patterns, and exam hall checklist for B.Tech students.',
    body: 'Plan your final 14 days with topic-weighted sprints, solve at least two previous JNTU-GV / Autonomous sets, and verify your hall ticket details early via the Examination Portal.',
  },
  {
    id: 'p2',
    slug: 'campus-placements-2026',
    title: 'How AITAM Students Cracked Product & Core Placement Drives',
    category: 'Placements',
    author_name: 'Training & Placement Cell',
    published_label: '10 Dec 2025',
    read_time: '6 min read',
    excerpt:
      'DSA practice schedules, core fundamentals, and mock interview takeaways from recent offers.',
    body: 'Top placed students combined daily problem-solving with clean project documentation and department mock panels conducted by alumni mentors.',
  },
  {
    id: 'p3',
    slug: 'avishkaar-hackathon-recap',
    title: 'Inside Avishkaar & Student Club Culture at AITAM Tekkali',
    category: 'Student Life',
    author_name: 'Student Editorial Board',
    published_label: '02 Dec 2025',
    read_time: '4 min read',
    excerpt:
      'Highlights from 48-hour coding sprints, IDEA Lab prototyping nights, and campus festivals.',
    body: 'From hardware builds inside the AICTE IDEA Lab to go-karting track testing and cultural showcases, student life thrives across multidisciplinary clubs.',
  },
]

const CATEGORIES = ['All', 'Exams', 'Placements', 'Student Life']

const INITIAL_SUB = {
  author_name: '',
  roll_number: '',
  email: '',
  department: 'CSE',
  category: 'Student Life',
  title: '',
  excerpt: '',
  body: '',
}

export default function App() {
  const [posts, setPosts] = useState(FALLBACK_POSTS)
  const [activeCat, setActiveCat] = useState('All')
  const [searchInput, setSearchInput] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')

  // Modals: 'login' | 'submit' | 'read' | null
  const [modal, setModal] = useState(null)
  const [activePost, setActivePost] = useState(null)

  // Safe Demo Login (zero credential capture)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginCleared, setLoginCleared] = useState(false)

  // Submit Blog Post (Supabase blog_submissions + blog-uploads)
  const [subForm, setSubForm] = useState(INITIAL_SUB)
  const [coverFile, setCoverFile] = useState(null)
  const [subBusy, setSubBusy] = useState(false)
  const [subRef, setSubRef] = useState('')
  const [subErr, setSubErr] = useState('')

  // Toasts
  const [toasts, setToasts] = useState([])
  const timerRef = useRef({})

  const toast = (type, msg) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((p) => [...p.slice(-3), { id, type, msg }])
    timerRef.current[id] = setTimeout(() => {
      setToasts((p) => p.filter((t) => t.id !== id))
      delete timerRef.current[id]
    }, 4500)
  }

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const { data } = await supabase
          .from('blog_posts')
          .select('*')
          .order('sort_order', { ascending: true })
        if (!cancelled && data?.length) setPosts(data)
      } catch {
        // Keep bundled posts
      }
    }
    load()
    return () => {
      cancelled = true
      Object.values(timerRef.current).forEach(clearTimeout)
    }
  }, [])

  const filteredPosts = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase()
    return posts.filter((p) => {
      const catOk = activeCat === 'All' || p.category === activeCat
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [posts, activeCat, appliedQuery])

  const handleSearch = (e) => {
    e.preventDefault()
    setAppliedQuery(searchInput)
  }

  const handleSafeLogin = (e) => {
    e.preventDefault()
    setLoginEmail('')
    setLoginPass('')
    setLoginCleared(true)
    toast('success', 'Demo notice: login inputs cleared locally and never stored.')
  }

  const handleSubmitPost = async (e) => {
    e.preventDefault()
    setSubErr('')
    setSubBusy(true)
    try {
      const up = coverFile ? await uploadBlogCover(coverFile) : {}
      const ref = `BLG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('blog_submissions').insert({
        sub_ref: ref,
        author_name: subForm.author_name.trim(),
        roll_number: subForm.roll_number.trim() || null,
        email: subForm.email.trim(),
        department: subForm.department,
        category: subForm.category,
        title: subForm.title.trim(),
        excerpt: subForm.excerpt.trim(),
        body: subForm.body.trim(),
        cover_url: up.url || null,
        cover_name: up.name || null,
      })
      if (error) throw error
      setSubRef(ref)
      setSubForm(INITIAL_SUB)
      setCoverFile(null)
      toast('success', `Article submitted! Ref: ${ref}`)
    } catch (err) {
      const msg = err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.'
      setSubErr(msg)
      toast('error', msg)
    } finally {
      setSubBusy(false)
    }
  }

  return (
    <div className="bg-page">
      {/* 1. HEADER */}
      <header className="bg-header">
        <div className="bg-container header-inner">
          <a href="#top" className="bg-brand">
            <img src="/images/aitam-logo.png" alt="AITAM Autonomous" className="bg-logo" />
          </a>

          <button
            type="button"
            className="btn-login-pill"
            onClick={() => {
              setLoginCleared(false)
              setModal('login')
            }}
          >
            <span>Login</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {/* 2. SOFT PASTEL HERO + SEARCH + CATEGORY PILLS */}
      <main id="top" className="bg-hero">
        <div className="bg-container hero-inner">
          <h1 className="hero-heading">Your journey starts here.</h1>
          <p className="hero-sub">
            This is your platform to explore and discover new opportunities. Whether it&apos;s a
            small update or a significant milestone, your journey begins right here.
          </p>

          <form onSubmit={handleSearch} className="search-box">
            <input
              type="search"
              placeholder="Search for blogs"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value)
                if (!e.target.value) setAppliedQuery('')
              }}
              aria-label="Search for blogs"
            />
            <button type="submit" className="btn-search">
              Search
            </button>
          </form>

          <div className="cat-pills" role="tablist" aria-label="Blog categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                className={`cat-pill ${activeCat === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3. BLOG FEED (shown cleanly when searching/filtering or below fold) */}
          <div className="posts-section">
            <div className="posts-top-bar">
              <span className="posts-count">
                {appliedQuery
                  ? `Showing ${filteredPosts.length} result${filteredPosts.length === 1 ? '' : 's'} for "${appliedQuery}"`
                  : `${filteredPosts.length} Latest Stories`}
              </span>
              <button
                type="button"
                className="btn-write"
                onClick={() => {
                  setSubRef('')
                  setSubErr('')
                  setModal('submit')
                }}
              >
                <PenSquare size={14} /> Write a Blog
              </button>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="empty-state">
                <p>No blogs matched your search. Try clearing the search or choosing All.</p>
                <button
                  type="button"
                  className="btn-search"
                  onClick={() => {
                    setSearchInput('')
                    setAppliedQuery('')
                    setActiveCat('All')
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="posts-grid">
                {filteredPosts.map((post) => (
                  <article key={post.id || post.slug} className="post-card">
                    <div className="post-meta-top">
                      <span className="post-badge">{post.category}</span>
                      <span className="post-date">{post.published_label}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="post-footer">
                      <span>{post.author_name} · {post.read_time}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePost(post)
                          setModal('read')
                        }}
                      >
                        Read →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 4. EXACT SOFT-ROSE FOOTER */}
      <footer className="bg-footer">
        <div className="bg-container">
          <div className="footer-grid">
            <div className="footer-about">
              <img src="/images/aitam-logo.png" alt="AITAM Logo" className="footer-logo" />
              <p className="corp-label">Corporate Logo</p>
              <p>
                Sri Aditya Educational Society (ESTD-2000) started a Technical Institution to impart
                highest quality and standards in the north coastal A.P.
              </p>
              <p>Add: K.Kotturu, Tekkali, Srikakulam</p>
              <p>Call: +91 - 92466 57908</p>
              <p>Email: info@adityatekkali.edu.in</p>
            </div>

            <div className="footer-col">
              <h4>Useful Links</h4>
              <a href="https://www.aicte-india.org" target="_blank" rel="noreferrer">AICTE</a>
              <a href="https://www.ugc.gov.in" target="_blank" rel="noreferrer">UGC</a>
              <a href="https://apsche.ap.gov.in" target="_blank" rel="noreferrer">APSCHE</a>
              <a href="https://jntugv.edu.in" target="_blank" rel="noreferrer">JNTU-GV</a>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Admissions</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Fee Payment Steps</a>
              <button type="button" onClick={() => setModal('submit')}>Student Registration Form</button>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Downloads</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Anti-Ragging</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Grievance Cell</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Careers</a>
            </div>

            <div className="footer-col">
              <h4>Aitam Portals</h4>
              <a href="https://exams.adityatekkali.edu.in" target="_blank" rel="noreferrer">Examination Portal</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Student Portal</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Faculty Portal</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Fee Payment</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">Student Verification</a>
              <a href="https://alumni.aitamtekkali.site" target="_blank" rel="noreferrer">Alumni Portal</a>
              <a href="https://www.adityatekkali.edu.in" target="_blank" rel="noreferrer">AICTE Skill Test</a>
            </div>
          </div>

          <div className="footer-copy">
            Copyright 2025 © - All Right Reserved.
          </div>
        </div>
      </footer>

      {/* SAFE DEMO LOGIN MODAL */}
      {modal === 'login' && (
        <div className="bg-modal-backdrop" onClick={() => setModal(null)}>
          <div className="bg-modal bg-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="bg-modal-head">
              <h3>AITAM Blog Sign In</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="bg-modal-body">
              <div className="safe-note">
                <ShieldCheck size={17} />
                <span>
                  Phishing-awareness demo: entered credentials are cleared locally and{' '}
                  <strong>never sent or stored in Supabase</strong>.
                </span>
              </div>
              {loginCleared ? (
                <div className="ok-panel">
                  <Lock size={34} />
                  <h4>Cleared Safely</h4>
                  <p>Use <strong>Write a Blog</strong> to test Supabase article submission.</p>
                  <button type="button" className="btn-search" onClick={() => setModal(null)}>Close</button>
                </div>
              ) : (
                <form onSubmit={handleSafeLogin} className="bg-form">
                  <label><span>Email / Roll Number</span><input type="text" placeholder="student@adityatekkali.edu.in" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} /></label>
                  <label><span>Password</span><input type="password" placeholder="Not stored or transmitted" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} /></label>
                  <button type="submit" className="btn-search btn-full">Preview Safe Demo Login</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT BLOG POST MODAL */}
      {modal === 'submit' && (
        <div className="bg-modal-backdrop" onClick={() => setModal(null)}>
          <div className="bg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bg-modal-head">
              <h3>Submit a Blog Article</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="bg-modal-body">
              {subRef ? (
                <div className="ok-panel">
                  <CheckCircle2 size={40} className="ok-green" />
                  <h4>Article Submitted!</h4>
                  <p>Reference ID: <strong>{subRef}</strong></p>
                  <button type="button" className="btn-search" onClick={() => setModal(null)}>Done</button>
                </div>
              ) : (
                <form onSubmit={handleSubmitPost} className="bg-form">
                  {subErr && <div className="bg-err">{subErr}</div>}
                  <div className="r-2">
                    <label><span>Author Name *</span><input type="text" required value={subForm.author_name} onChange={(e) => setSubForm({ ...subForm, author_name: e.target.value })} /></label>
                    <label><span>Roll Number</span><input type="text" placeholder="e.g., 22A51A0501" value={subForm.roll_number} onChange={(e) => setSubForm({ ...subForm, roll_number: e.target.value })} /></label>
                  </div>
                  <div className="r-3">
                    <label><span>Email *</span><input type="email" required value={subForm.email} onChange={(e) => setSubForm({ ...subForm, email: e.target.value })} /></label>
                    <label><span>Department</span><select value={subForm.department} onChange={(e) => setSubForm({ ...subForm, department: e.target.value })}><option>CSE</option><option>CSM</option><option>ECE</option><option>EEE</option><option>ME</option><option>CIVIL</option><option>IT</option><option>MBA</option></select></label>
                    <label><span>Category *</span><select value={subForm.category} onChange={(e) => setSubForm({ ...subForm, category: e.target.value })}><option>Exams</option><option>Placements</option><option>Student Life</option></select></label>
                  </div>
                  <label><span>Article Title *</span><input type="text" required value={subForm.title} onChange={(e) => setSubForm({ ...subForm, title: e.target.value })} /></label>
                  <label><span>Short Summary *</span><input type="text" required value={subForm.excerpt} onChange={(e) => setSubForm({ ...subForm, excerpt: e.target.value })} /></label>
                  <label><span>Article Content *</span><textarea rows={4} required value={subForm.body} onChange={(e) => setSubForm({ ...subForm, body: e.target.value })} /></label>
                  <label className="upload-box">
                    <Upload size={15} />
                    <span>{coverFile ? coverFile.name : 'Upload Cover Image (optional, max 5 MB)'}</span>
                    <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} />
                  </label>
                  <button type="submit" className="btn-search btn-full" disabled={subBusy}>
                    {subBusy ? <Loader2 size={15} className="spin" /> : null}
                    <span>{subBusy ? 'Submitting...' : 'Submit Blog Article'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* READ POST MODAL */}
      {modal === 'read' && activePost && (
        <div className="bg-modal-backdrop" onClick={() => setModal(null)}>
          <div className="bg-modal bg-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="bg-modal-head">
              <h3>{activePost.category}</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="bg-modal-body">
              <p className="read-meta">{activePost.author_name} · {activePost.published_label} · {activePost.read_time}</p>
              <h4 className="read-title">{activePost.title}</h4>
              <p className="read-body">{activePost.body}</p>
              <button type="button" className="btn-search btn-full" onClick={() => setModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {toasts.length > 0 && (
        <div className="bg-toasts">
          {toasts.map((t) => (
            <div key={t.id} className={`bg-toast is-${t.type}`}>{t.msg}</div>
          ))}
        </div>
      )}
    </div>
  )
}
