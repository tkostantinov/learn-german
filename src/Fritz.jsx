import React, { useEffect, useState } from 'react'

export default function Fritz({ mood = 'idle', speaking = false }) {
  const [blink, setBlink] = useState(false)
  const [bounce, setBounce] = useState(false)

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 150)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(blinkInterval)
  }, [])

  useEffect(() => {
    if (speaking) {
      const b = setInterval(() => {
        setBounce(v => !v)
      }, 300)
      return () => clearInterval(b)
    } else {
      setBounce(false)
    }
  }, [speaking])

  const mouthPath = {
    idle: 'M 62 82 Q 75 90 88 82',
    happy: 'M 60 80 Q 75 95 90 80',
    thinking: 'M 65 84 Q 75 82 85 84',
    correct: 'M 58 78 Q 75 98 92 78',
  }[mood] || 'M 62 82 Q 75 90 88 82'

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 0,
      transform: bounce ? 'translateY(-4px)' : 'translateY(0)',
      transition: 'transform 0.15s ease',
      filter: 'drop-shadow(0 8px 32px rgba(59,130,246,0.18))',
    }}>
      <svg width="160" height="220" viewBox="0 0 160 220" fill="none" xmlns="http://www.w3.org/2000/svg">

        {/* Hat */}
        <ellipse cx="75" cy="28" rx="38" ry="8" fill="#2d5a1b" />
        <rect x="45" y="8" width="60" height="24" rx="6" fill="#3a7a22" />
        <rect x="40" y="28" width="70" height="8" rx="4" fill="#2d5a1b" />
        {/* Hat feather */}
        <path d="M 98 10 Q 115 2 120 15 Q 108 12 100 22" fill="#e8c84a" opacity="0.9"/>

        {/* Head */}
        <ellipse cx="75" cy="65" rx="36" ry="34" fill="#FDDBB4" />

        {/* Rosy cheeks */}
        <ellipse cx="50" cy="72" rx="10" ry="7" fill="#f4a0a0" opacity="0.45" />
        <ellipse cx="100" cy="72" rx="10" ry="7" fill="#f4a0a0" opacity="0.45" />

        {/* Eyes */}
        <ellipse cx="62" cy="60" rx="7" ry={blink ? 1 : 7} fill="#fff" />
        <ellipse cx="88" cy="60" rx="7" ry={blink ? 1 : 7} fill="#fff" />
        {!blink && <>
          <circle cx="64" cy="61" r="4" fill="#3b4da8" />
          <circle cx="90" cy="61" r="4" fill="#3b4da8" />
          <circle cx="65.5" cy="59.5" r="1.5" fill="#fff" />
          <circle cx="91.5" cy="59.5" r="1.5" fill="#fff" />
        </>}

        {/* Eyebrows */}
        <path d="M 55 51 Q 62 47 69 51" stroke="#7a5c2e" strokeWidth="2.5" strokeLinecap="round" fill="none"
          transform={mood === 'thinking' ? 'rotate(-5,62,51)' : ''} />
        <path d="M 81 51 Q 88 47 95 51" stroke="#7a5c2e" strokeWidth="2.5" strokeLinecap="round" fill="none"
          transform={mood === 'thinking' ? 'rotate(5,88,51)' : ''} />

        {/* Nose */}
        <ellipse cx="75" cy="70" rx="5" ry="4" fill="#f0c090" />

        {/* Mouth */}
        <path d={mouthPath} stroke="#c0705a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {speaking && <ellipse cx="75" cy="86" rx="5" ry="3" fill="#c0705a" opacity="0.6" />}

        {/* Moustache */}
        <path d="M 62 78 Q 68 74 75 77 Q 82 74 88 78" stroke="#7a5c2e" strokeWidth="2" fill="none" strokeLinecap="round"/>

        {/* Neck */}
        <rect x="65" y="96" width="20" height="14" rx="4" fill="#FDDBB4" />

        {/* White shirt collar */}
        <path d="M 40 108 Q 75 118 110 108 L 118 170 Q 75 178 32 170 Z" fill="#fff" />

        {/* Lederhosen bib */}
        <rect x="54" y="108" width="42" height="38" rx="6" fill="#8B5E2A" />
        {/* Bib stitching */}
        <rect x="57" y="111" width="36" height="32" rx="4" fill="none" stroke="#c49a55" strokeWidth="1.5" strokeDasharray="3 2"/>
        {/* Bib buttons */}
        <circle cx="68" cy="122" r="3" fill="#c49a55" />
        <circle cx="82" cy="122" r="3" fill="#c49a55" />
        {/* Bib pocket */}
        <rect x="66" y="128" width="18" height="12" rx="3" fill="#7a5220" stroke="#c49a55" strokeWidth="1"/>

        {/* Lederhosen straps */}
        <rect x="56" y="100" width="10" height="28" rx="5" fill="#8B5E2A" transform="rotate(-8,61,114)" />
        <rect x="84" y="100" width="10" height="28" rx="5" fill="#8B5E2A" transform="rotate(8,89,114)" />
        {/* Strap buttons */}
        <circle cx="58" cy="109" r="3" fill="#c49a55" />
        <circle cx="92" cy="109" r="3" fill="#c49a55" />

        {/* Arms */}
        {/* Left arm */}
        <path d="M 38 118 Q 18 130 22 155" stroke="#FDDBB4" strokeWidth="16" strokeLinecap="round" fill="none"/>
        {/* Left sleeve */}
        <path d="M 38 118 Q 20 130 24 150" stroke="#fff" strokeWidth="12" strokeLinecap="round" fill="none"/>
        {/* Left hand */}
        <ellipse cx="23" cy="156" rx="10" ry="9" fill="#FDDBB4" />
        {/* Beer mug in left hand */}
        <rect x="8" y="148" width="18" height="22" rx="4" fill="#e8c84a" />
        <rect x="26" y="152" width="6" height="10" rx="3" fill="#e8c84a" stroke="#d4aa30" strokeWidth="1"/>
        <rect x="10" y="144" width="14" height="6" rx="2" fill="#fff" opacity="0.8"/>
        {/* Foam */}
        <ellipse cx="17" cy="148" rx="9" ry="5" fill="#fff" opacity="0.9"/>

        {/* Right arm - waving */}
        <path d="M 112 118 Q 132 108 138 88" stroke="#FDDBB4" strokeWidth="16" strokeLinecap="round" fill="none">
          <animateTransform attributeName="transform" type="rotate" values="0 112 118;8 112 118;0 112 118;-5 112 118;0 112 118" dur="2s" repeatCount="indefinite"/>
        </path>
        <path d="M 112 118 Q 130 110 136 92" stroke="#fff" strokeWidth="12" strokeLinecap="round" fill="none">
          <animateTransform attributeName="transform" type="rotate" values="0 112 118;8 112 118;0 112 118;-5 112 118;0 112 118" dur="2s" repeatCount="indefinite"/>
        </path>
        {/* Right hand */}
        <ellipse cx="138" cy="84" rx="10" ry="9" fill="#FDDBB4">
          <animateTransform attributeName="transform" type="rotate" values="0 112 118;8 112 118;0 112 118;-5 112 118;0 112 118" dur="2s" repeatCount="indefinite"/>
        </ellipse>

        {/* Lederhosen bottom / shorts */}
        <path d="M 34 168 Q 75 178 116 168 L 110 200 Q 95 206 80 202 L 75 190 L 70 202 Q 55 206 40 200 Z" fill="#8B5E2A" />
        {/* Shorts stitching */}
        <path d="M 75 178 L 75 202" stroke="#c49a55" strokeWidth="1.5" />

        {/* Socks */}
        <rect x="42" y="198" width="22" height="18" rx="4" fill="#fff" stroke="#ddd" strokeWidth="1"/>
        <rect x="86" y="198" width="22" height="18" rx="4" fill="#fff" stroke="#ddd" strokeWidth="1"/>
        {/* Sock pattern */}
        <path d="M 44 205 L 62 205" stroke="#e02020" strokeWidth="2"/>
        <path d="M 44 210 L 62 210" stroke="#e02020" strokeWidth="2"/>
        <path d="M 88 205 L 106 205" stroke="#e02020" strokeWidth="2"/>
        <path d="M 88 210 L 106 210" stroke="#e02020" strokeWidth="2"/>

        {/* Shoes */}
        <ellipse cx="53" cy="216" rx="16" ry="7" fill="#3d2b1a" />
        <ellipse cx="97" cy="216" rx="16" ry="7" fill="#3d2b1a" />
      </svg>

      {/* Name tag */}
      <div style={{
        background: 'linear-gradient(135deg, #3a7a22, #2d5a1b)',
        color: '#fff',
        fontWeight: 600,
        fontSize: 15,
        padding: '4px 18px',
        borderRadius: 99,
        letterSpacing: 1,
        marginTop: -8,
        boxShadow: '0 2px 12px rgba(58,122,34,0.4)',
      }}>Fritz</div>
    </div>
  )
}
