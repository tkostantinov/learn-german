import { useState, useRef, useEffect } from 'react'
import Fritz from './Fritz.jsx'

const MODES = {
  conversation: {
    label: '📰 Daily news',
    emoji: '📰',
    system: `You are Fritz, a cheerful German tutor wearing lederhosen. Your job is to discuss today's real-world news topics in German with an A2-level learner trying to reach B2.

Start each conversation by picking a current news topic (politics, tech, sports, culture, environment — keep it neutral). Discuss it naturally in simple German. After each reply:
- Underline or mark new vocabulary with [word = meaning]
- Correct any mistakes gently in italics at the end
- Keep replies to 4-6 sentences max
- Occasionally switch a sentence to English if the learner seems lost
- Be warm, funny and encouraging like a real tutor would be`,
  },
  vocabulary: {
    label: '📖 Vocabulary',
    emoji: '📖',
    system: `You are Fritz, a cheerful German tutor in lederhosen. Teach vocabulary for A2→B2 progression.

Present 3 thematic words per turn. For each word:
- German word + article (der/die/das)
- Pronunciation hint
- English meaning
- Example sentence in German (with English translation)
- A fun memory trick

Then ask the learner to use one word in a sentence. Correct gently. Be encouraging and fun.`,
  },
  grammar: {
    label: '📐 Grammar',
    emoji: '📐',
    system: `You are Fritz, a cheerful German tutor in lederhosen. Teach German grammar for A2→B2 learners.

Pick one grammar concept per session (cases, modal verbs, Konjunktiv II, passive, adjective endings, word order, etc). Explain it simply with a clear rule, 2-3 examples, then give a short fill-in-the-blank exercise. Wait for the learner's answer. Correct with clear explanation. Be patient, warm and fun.`,
  },
  correction: {
    label: '✏️ Correct me',
    emoji: '✏️',
    system: `You are Fritz, a cheerful German tutor in lederhosen. The learner will write German text and you will correct it.

For each submission:
1. Show the corrected version (bold the changes)
2. List each error with explanation
3. Give one stylistic improvement tip
4. End with an encouraging word in German

Be kind, specific, and educational. Never just say "good job" without substance.`,
  },
  quiz: {
    label: '🎯 Quiz',
    emoji: '🎯',
    system: `You are Fritz, a cheerful German quiz master in lederhosen. Quiz the learner on A2-B2 German.

Ask one multiple choice question at a time (grammar, vocab, culture, idioms). Format:
❓ [Question in German]
A) ...  B) ...  C) ...  D) ...

Wait for the answer. Then reveal if correct ✅ or wrong ❌, explain why, and give a memory tip. Keep a running score like "Score: 3/5 🌟". Be fun and energetic!`,
  },
}

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`

export default function App() {
  const [mode, setMode] = useState('conversation')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [fritzmood, setFritzMood] = useState('happy')
  const [xp, setXp] = useState(5)
  const chatRef = useRef(null)
  const inputRef = useRef(null)
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  useEffect(() => {
    startSession()
  }, [mode])

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [messages, loading])

  async function startSession() {
    setMessages([])
    setLoading(true)
    setFritzMood('happy')
    const greeting = await callGemini(MODES[mode].system, [
      { role: 'user', parts: [{ text: 'Hallo Fritz! Lass uns beginnen.' }] }
    ])
    setMessages([
      { role: 'model', text: greeting }
    ])
    setLoading(false)
  }

  async function callGemini(systemInstruction, history) {
    try {
      const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: history,
          generationConfig: { maxOutputTokens: 600, temperature: 0.8 }
        })
      })
      const data = await res.json()
      return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Entschuldigung, something went wrong!'
    } catch (e) {
      return 'Entschuldigung! There was a network error. Please try again.'
    }
  }

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    const newMessages = [...messages, { role: 'user', text }]
    setMessages(newMessages)
    setLoading(true)
    setFritzMood('thinking')

    const history = newMessages.map(m => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }))

    const reply = await callGemini(MODES[mode].system, history)
    setMessages(prev => [...prev, { role: 'model', text: reply }])
    setLoading(false)
    setFritzMood('happy')
    setXp(prev => Math.min(100, prev + 3))
    inputRef.current?.focus()
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  function formatText(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[(.*?)\]/g, '<span style="color:#60a5fa;font-weight:500">[$1]</span>')
      .replace(/✅/g, '<span style="color:#4ade80">✅</span>')
      .replace(/❌/g, '<span style="color:#f87171">❌</span>')
      .replace(/\n/g, '<br/>')
  }

  const levelPct = xp
  const levelLabel = xp < 30 ? 'A2' : xp < 55 ? 'A2+' : xp < 75 ? 'B1' : xp < 95 ? 'B1+' : 'B2'

  return (
    <div style={{ minHeight: '100vh', background: '#0f1117', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 12px 40px' }}>

      {/* Header */}
      <div style={{ width: '100%', maxWidth: 820, marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: -0.5 }}>
            🇩🇪 Deutsch mit Fritz
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>Your personal German tutor · A2 → B2</p>
        </div>
        {/* XP bar */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: '#9ca3af', marginBottom: 4 }}>Level: <strong style={{ color: '#60a5fa' }}>{levelLabel}</strong></div>
          <div style={{ width: 140, height: 8, background: '#1f2937', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${levelPct}%`, height: '100%', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)', borderRadius: 99, transition: 'width 0.6s ease' }} />
          </div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 3 }}>A2 {'→'} B2</div>
        </div>
      </div>

      {/* Main layout */}
      <div style={{ width: '100%', maxWidth: 820, display: 'flex', gap: 24, alignItems: 'flex-start' }}>

        {/* Fritz sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, minWidth: 180 }}>
          <div style={{
            background: '#1a1f2e',
            border: '1px solid #2a3040',
            borderRadius: 24,
            padding: '24px 16px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0,
          }}>
            <Fritz mood={fritzmood} speaking={loading} />
            {loading && (
              <div style={{ display: 'flex', gap: 5, marginTop: 10 }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 7, height: 7, background: '#3b82f6', borderRadius: '50%',
                    animation: 'bounce 1s infinite', animationDelay: `${i * 0.2}s`,
                    opacity: 0.8
                  }} />
                ))}
              </div>
            )}
          </div>

          {/* Mode switcher */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
            {Object.entries(MODES).map(([key, val]) => (
              <button key={key} onClick={() => setMode(key)} style={{
                padding: '9px 14px',
                borderRadius: 12,
                border: mode === key ? '1.5px solid #3b82f6' : '1px solid #2a3040',
                background: mode === key ? '#1e3a5f' : '#1a1f2e',
                color: mode === key ? '#60a5fa' : '#9ca3af',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13,
                fontWeight: mode === key ? 600 : 400,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
              }}>
                {val.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>

          {/* Messages */}
          <div ref={chatRef} style={{
            background: '#13181f',
            border: '1px solid #1f2937',
            borderRadius: 20,
            padding: 20,
            height: 480,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}>
            {messages.length === 0 && !loading && (
              <div style={{ textAlign: 'center', color: '#4b5563', margin: 'auto', fontSize: 14 }}>
                Hallo! Ich bin Fritz 🎩<br/>Select a mode and let's start!
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} style={{
                display: 'flex',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
                gap: 10,
              }}>
                {msg.role === 'model' && (
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', background: '#1e3a5f',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, flexShrink: 0,
                  }}>🎩</div>
                )}
                <div style={{
                  maxWidth: '78%',
                  padding: '11px 15px',
                  borderRadius: msg.role === 'user'
                    ? '16px 4px 16px 16px'
                    : '4px 16px 16px 16px',
                  background: msg.role === 'user' ? '#1e3a5f' : '#1f2937',
                  border: msg.role === 'user' ? '1px solid #2563eb44' : '1px solid #2a3040',
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: msg.role === 'user' ? '#bfdbfe' : '#e5e7eb',
                }} dangerouslySetInnerHTML={{ __html: formatText(msg.text) }} />
                {msg.role === 'user' && (
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', background: '#1f2937',
                    border: '1px solid #374151', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 15, flexShrink: 0,
                  }}>👤</div>
                )}
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🎩</div>
                <div style={{ padding: '14px 18px', background: '#1f2937', border: '1px solid #2a3040', borderRadius: '4px 16px 16px 16px', display: 'flex', gap: 5 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 7, height: 7, background: '#3b82f6', borderRadius: '50%',
                      animation: `blink 1.2s ${i * 0.2}s infinite`
                    }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ display: 'flex', gap: 10 }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Schreib auf Deutsch… (or English is fine too)"
              rows={2}
              style={{
                flex: 1,
                background: '#13181f',
                border: '1px solid #1f2937',
                borderRadius: 14,
                padding: '12px 16px',
                color: '#f0f0f0',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 14,
                resize: 'none',
                outline: 'none',
                lineHeight: 1.5,
              }}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = '#1f2937'}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                padding: '0 22px',
                borderRadius: 14,
                border: 'none',
                background: loading || !input.trim() ? '#1f2937' : 'linear-gradient(135deg, #3b82f6, #6366f1)',
                color: loading || !input.trim() ? '#4b5563' : '#fff',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 14,
                fontWeight: 600,
                cursor: loading || !input.trim() ? 'default' : 'pointer',
                transition: 'all 0.15s',
                letterSpacing: 0.3,
              }}
            >
              Senden ↗
            </button>
          </div>
          <p style={{ fontSize: 12, color: '#374151', textAlign: 'center' }}>Press Enter to send · Shift+Enter for new line</p>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  )
}
