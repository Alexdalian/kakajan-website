import { useState, useEffect, useRef } from "react";

/* ─── Font Loader ─────────────────────────────────────────────────────────── */
function FontLoader() {
  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700;900&family=Outfit:wght@300;400;500;600;700&family=Noto+Serif+SC:wght@400;700;900&display=swap";
    l.rel = "stylesheet";
    document.head.appendChild(l);
  }, []);
  return null;
}

/* ─── Theme tokens ────────────────────────────────────────────────────────── */
const T = {
  light: {
    bg:          "#F8F5F2",
    surface:     "#FFFFFF",
    card:        "#FFFFFF",
    border:      "#EDE8E2",
    text:        "#111010",
    sub:         "#6B5E52",
    accent:      "#CC0E2A",
    accentD:     "#8C0A1C",
    accentFade:  "#FFF0F2",
    gold:        "#C8900A",
    goldFade:    "#FFF8ED",
    ink:         "#1A1010",
  },
  dark: {
    bg:          "#0D0908",
    surface:     "#160C0C",
    card:        "#1F1212",
    border:      "#2E1A1A",
    text:        "#F3EDEA",
    sub:         "#9C8880",
    accent:      "#E01030",
    accentD:     "#CC0E2A",
    accentFade:  "#2A0810",
    gold:        "#E0A818",
    goldFade:    "#1E160A",
    ink:         "#F3EDEA",
  },
};

/* ─── Data ────────────────────────────────────────────────────────────────── */
const NAV = ["Baş sahypa", "Mugallym", "Kurslar", "Usullar", "Netiجeler", "Habarlaş"];
const NAV_IDS = ["home", "about", "courses", "methods", "results", "contact"];

const HSK = [
  { level: "HSK 1", emoji: "🌱", color: "#22C55E",  weeks: "8 hepde",  vocab: "150 söz",    grammar: "Ýönekeý sözlemler",       speaking: "Salamlaşmak",          desc: "Başlangyç derejedäki talyplar üçin. Hytaý diliniň esaslaryny guruň." },
  { level: "HSK 2", emoji: "🌿", color: "#3B82F6",  weeks: "10 hepde", vocab: "300 söz",    grammar: "Gündelik gepleşik",        speaking: "Gündelik söhbetler",   desc: "Söz baýlygyňyzy giňeldiň we ýönekeý gepleşikleri erkin alyp baryň." },
  { level: "HSK 3", emoji: "🌳", color: "#F59E0B",  weeks: "12 hepde", vocab: "600 söz",    grammar: "Çylşyrymly sözlemler",     speaking: "Syýahat we durmuş",    desc: "Gündelik durmuşdaky köp ýagdaýlarda aragatnaşyk guruň." },
  { level: "HSK 4", emoji: "🦅", color: "#8B5CF6",  weeks: "16 hepde", vocab: "1200 söz",   grammar: "Ýokary derejeli gurluşlar", speaking: "Akademik we iş dili",  desc: "Giň gepleşik mümkinçilikleri. Uniwersitet derejesindäki bilim." },
  { level: "HSK 5", emoji: "🏆", color: "#CC0E2A",  weeks: "20 hepde", vocab: "2500 söz",   grammar: "Ýerli hytaý dili derejesi", speaking: "Çekişme we prezentasiýa", desc: "Hytaý gazetlerini okaň we resmi resminamalary düşüniň." },
];

const METHODS = [
  { icon: "🗣️", title: "Interaktiw sapaklary",        desc: "Her sapakda janly söhbet türgenleşikleri we dessine aýdylyş düzeltmesi." },
  { icon: "📱", title: "Gysga wideo sapaklary",        desc: "TikTok stilindäki mikro-sapaklary — sözlügi we grammatikany 60 sekuntda öwreniň." },
  { icon: "🃏", title: "Akylly flýuger kartlar",       desc: "Sözlügi hemişelik ýatda galyjy edýän gaýtalama ulgamy." },
  { icon: "📝", title: "Synag taýýarlygy",             desc: "Gowsyz nokatlaryny derňemek bilen doly HSK simulýasiýa synaglary." },
  { icon: "🎯", title: "Gündelik wezipeler",           desc: "Depgini saklamak üçin her gün kiçi wezipeler iberilýär." },
  { icon: "🎙️", title: "Aýdylyş düzetmesi",           desc: "Öz sesini ýaz, düzelt — öwez sesleri hatdan has çalt öwren." },
];

const REVIEWS = [
  { name: "Merdan Ç.",  flag: "🇹🇲", level: "HSK 3 geçdi",  text: "Teacher Kakajan bilen 8 aýda HSK 3-i geçdim. Onuň usuly şeýle bir düşnükli, hiç wagt ýadamadym!", stars: 5 },
  { name: "Gülälek B.", flag: "🇹🇲", level: "HSK 2 geçdi",  text: "Hytaý harplary meni gorkyzdyrdy. Indi olary hiç pikir etmän okap bilýärin. Köp sag bol!", stars: 5 },
  { name: "Serdar A.",  flag: "🇹🇲", level: "HSK 4 geçdi",  text: "Birinji denemede HSK 4 geçdim. Synag taýýarlygy sapaklary we jikme-jik düşündiriş hemmesini çözdi.", stars: 5 },
  { name: "Aýnur M.",  flag: "🇹🇲", level: "HSK 1 geçdi",  text: "Onlaýn sapaklar hemişe gyzykly we hiç wagt ýadan däldi. Teacher Kakajan her ädimde goldaýar.", stars: 5 },
];

const QUIZ_Q = [
  { q: "Hytaý dilinde 'Salam' nähili aýdylýar?", opts: ["再见", "你好", "谢谢", "对不起"], ans: 1 },
  { q: "'谢谢' näme manyny berýär?",              opts: ["Bagyşla", "Salam", "Sagbol", "Hoşlaş"], ans: 2 },
  { q: "Haýsy san 'üç' manyny berýär?",          opts: ["一", "二", "三", "四"], ans: 2 },
  { q: "'我爱你' näme manyny berýär?",            opts: ["Men ajygandym", "Seni söýýärin", "Men gowy", "Adym ..."], ans: 1 },
];

const HANJA = ["你","好","中","文","学","习","汉","语","成","功","爱","国","美","大","小","人","日","月","山","水"];

/* ─── helpers ─────────────────────────────────────────────────────────────── */
const useTheme = () => {
  const [dark, setDark] = useState(false);
  return { t: dark ? T.dark : T.light, dark, toggle: () => setDark(d => !d) };
};

const scrollTo = id => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

/* ─── Floating characters bg ─────────────────────────────────────────────── */
function FloatingBg({ t }) {
  return (
    <div style={{ position:"absolute", inset:0, overflow:"hidden", pointerEvents:"none", zIndex:0 }}>
      {HANJA.map((ch, i) => (
        <span key={i} style={{
          position: "absolute",
          left: `${(i * 19 + 3) % 95}%`,
          top:  `${(i * 13 + 5) % 90}%`,
          fontSize: 18 + (i % 5) * 10,
          color: t.accent,
          opacity: 0.055,
          fontFamily: "'Noto Serif SC', serif",
          animation: `hFloat ${4 + i % 3}s ease-in-out ${i * 0.35}s infinite alternate`,
          userSelect: "none",
        }}>{ch}</span>
      ))}
      {/* big decorative circles */}
      <div style={{ position:"absolute", top:"-10%", right:"-8%", width:500, height:500, borderRadius:"50%", background:`radial-gradient(circle, ${t.accent}18 0%, transparent 68%)`, pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-15%", left:"-10%", width:400, height:400, borderRadius:"50%", background:`radial-gradient(circle, ${t.gold}14 0%, transparent 68%)`, pointerEvents:"none" }} />
    </div>
  );
}

/* ─── Section wrapper ─────────────────────────────────────────────────────── */
function Sec({ id, t, children, style = {} }) {
  return (
    <section id={id} style={{ padding:"5.5rem 1.5rem", position:"relative", ...style }}>
      <div style={{ maxWidth:1160, margin:"0 auto" }}>{children}</div>
    </section>
  );
}

function Heading({ t, tag, title, sub }) {
  return (
    <div style={{ textAlign:"center", marginBottom:"3.5rem" }}>
      <span style={{ display:"inline-block", background:t.accentFade, color:t.accent, borderRadius:50, padding:"0.3rem 1.2rem", fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:"1rem" }}>{tag}</span>
      <h2 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:"clamp(2rem,4.5vw,3.2rem)", fontWeight:900, color:t.text, margin:"0 0 1rem", lineHeight:1.15 }}>{title}</h2>
      {sub && <p style={{ color:t.sub, fontSize:16, maxWidth:580, margin:"0 auto", lineHeight:1.75 }}>{sub}</p>}
    </div>
  );
}

/* ─── Mini Quiz ───────────────────────────────────────────────────────────── */
function Quiz({ t }) {
  const [qi, setQi]         = useState(0);
  const [sel, setSel]       = useState(null);
  const [score, setScore]   = useState(0);
  const [done, setDone]     = useState(false);
  const q = QUIZ_Q[qi];

  const pick = i => {
    if (sel !== null) return;
    setSel(i);
    if (i === q.ans) setScore(s => s + 1);
    setTimeout(() => {
      if (qi + 1 < QUIZ_Q.length) { setQi(qi + 1); setSel(null); }
      else setDone(true);
    }, 950);
  };
  const reset = () => { setQi(0); setSel(null); setScore(0); setDone(false); };

  return (
    <div style={{ background:t.card, border:`1.5px solid ${t.border}`, borderRadius:22, padding:"2rem", maxWidth:460, margin:"0 auto" }}>
      {done ? (
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:52 }}>{score >= 3 ? "🏆" : "💪"}</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, fontWeight:900, color:t.text, margin:"0.7rem 0 0.4rem" }}>{score}/{QUIZ_Q.length} dogry!</div>
          <div style={{ color:t.sub, marginBottom:"1.5rem", fontSize:15 }}>
            {score === 4 ? "Ajaýyp! Sen tebigy zehin!" : score >= 2 ? "Gowy! Dowam et!" : "Yhlas et — başararsyň!"}
          </div>
          <button onClick={reset} style={{ background:t.accent, color:"#fff", border:"none", borderRadius:12, padding:"0.75rem 2rem", fontWeight:700, cursor:"pointer", fontSize:15 }}>Täzeden başla</button>
        </div>
      ) : (
        <>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"1.2rem" }}>
            <span style={{ color:t.sub, fontSize:13 }}>Sorag {qi+1}/{QUIZ_Q.length}</span>
            <span style={{ color:t.accent, fontWeight:700 }}>Bal: {score}</span>
          </div>
          <div style={{ fontSize:16, fontWeight:600, color:t.text, marginBottom:"1.5rem", lineHeight:1.55 }}>{q.q}</div>
          <div style={{ display:"grid", gap:10 }}>
            {q.opts.map((o, i) => {
              let bg = t.surface, bdr = t.border, col = t.text;
              if (sel !== null) {
                if (i === q.ans)                   { bg="#dcfce7"; bdr="#22c55e"; col="#15803d"; }
                else if (i === sel && i !== q.ans) { bg="#fee2e2"; bdr="#ef4444"; col="#b91c1c"; }
              }
              return (
                <button key={i} onClick={() => pick(i)}
                  style={{ background:bg, border:`2px solid ${bdr}`, borderRadius:12, padding:"0.75rem 1rem", textAlign:"left", cursor:"pointer", color:col, fontWeight:500, fontSize:15, transition:"all 0.2s", fontFamily:"'Outfit',sans-serif" }}>
                  {o}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Booking Calendar ────────────────────────────────────────────────────── */
function BookingCalendar({ t }) {
  const days = ["Du", "Si", "Ça", "Pe", "An", "Şe", "Ýe"];
  const slots = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];
  const [selDay, setSelDay]   = useState(null);
  const [selTime, setSelTime] = useState(null);
  const [booked, setBooked]   = useState(false);

  if (booked) return (
    <div style={{ background:t.card, border:`1.5px solid ${t.border}`, borderRadius:22, padding:"2.5rem", textAlign:"center" }}>
      <div style={{ fontSize:52 }}>✅</div>
      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, fontWeight:900, color:t.text, margin:"0.7rem 0 0.4rem" }}>Sapa bellenildi!</div>
      <div style={{ color:t.sub, fontSize:14, marginBottom:"1.5rem" }}>Teacher Kakajan siziň bilen {days[selDay]} güni sagat {selTime}-da habarlaşar.</div>
      <button onClick={() => { setBooked(false); setSelDay(null); setSelTime(null); }}
        style={{ background:t.accent, color:"#fff", border:"none", borderRadius:12, padding:"0.7rem 2rem", fontWeight:700, cursor:"pointer" }}>Täzeden saýla</button>
    </div>
  );

  return (
    <div style={{ background:t.card, border:`1.5px solid ${t.border}`, borderRadius:22, padding:"2rem" }}>
      <h3 style={{ fontWeight:700, color:t.text, marginBottom:"1.2rem", fontSize:17 }}>📅 Sapak bron et</h3>
      <div style={{ marginBottom:"1.2rem" }}>
        <div style={{ color:t.sub, fontSize:13, marginBottom:8 }}>Gün saýla:</div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {days.map((d, i) => (
            <button key={i} onClick={() => setSelDay(i)}
              style={{ width:42, height:42, borderRadius:10, border:`2px solid ${selDay===i ? t.accent : t.border}`, background:selDay===i ? t.accent : t.surface, color:selDay===i ? "#fff" : t.text, fontWeight:700, cursor:"pointer", fontSize:13 }}>
              {d}
            </button>
          ))}
        </div>
      </div>
      {selDay !== null && (
        <div style={{ marginBottom:"1.5rem" }}>
          <div style={{ color:t.sub, fontSize:13, marginBottom:8 }}>Wagt saýla:</div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {slots.map(s => (
              <button key={s} onClick={() => setSelTime(s)}
                style={{ padding:"0.4rem 0.9rem", borderRadius:10, border:`2px solid ${selTime===s ? t.accent : t.border}`, background:selTime===s ? t.accent : t.surface, color:selTime===s ? "#fff" : t.text, fontWeight:600, cursor:"pointer", fontSize:14 }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        disabled={selDay === null || selTime === null}
        onClick={() => setBooked(true)}
        style={{ background:selDay!==null&&selTime!==null ? t.accent : t.border, color: selDay!==null&&selTime!==null ? "#fff" : t.sub, border:"none", borderRadius:12, padding:"0.8rem 2rem", fontWeight:700, cursor: selDay!==null&&selTime!==null ? "pointer" : "default", width:"100%", fontSize:15, transition:"all 0.2s" }}>
        Sapak Bron Et
      </button>
    </div>
  );
}

/* ─── Progress Tracker ───────────────────────────────────────────────────── */
function ProgressTracker({ t }) {
  const [level, setLevel] = useState(1);
  const levels = [
    { n:"HSK 1", color:"#22C55E", p:100 },
    { n:"HSK 2", color:"#3B82F6", p: 75 },
    { n:"HSK 3", color:"#F59E0B", p: 45 },
    { n:"HSK 4", color:"#8B5CF6", p: 20 },
    { n:"HSK 5", color:"#CC0E2A", p:  5 },
  ];
  return (
    <div style={{ background:t.card, border:`1.5px solid ${t.border}`, borderRadius:22, padding:"2rem" }}>
      <h3 style={{ fontWeight:700, color:t.text, marginBottom:"1.5rem", fontSize:17 }}>📊 Öňegidişlik yzarlaýjy</h3>
      <div style={{ display:"flex", gap:8, marginBottom:"1.5rem", flexWrap:"wrap" }}>
        {levels.map((l,i) => (
          <button key={i} onClick={() => setLevel(i)}
            style={{ padding:"0.4rem 0.9rem", borderRadius:10, border:`2px solid ${level===i ? l.color : t.border}`, background:level===i ? l.color+"22" : t.surface, color:level===i ? l.color : t.sub, fontWeight:700, cursor:"pointer", fontSize:13 }}>
            {l.n}
          </button>
        ))}
      </div>
      {levels.map((l,i) => (
        <div key={i} style={{ marginBottom:"1rem" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
            <span style={{ fontSize:14, fontWeight:600, color:t.text }}>{l.n}</span>
            <span style={{ fontSize:13, color:t.sub }}>{l.p}%</span>
          </div>
          <div style={{ height:8, borderRadius:50, background:t.border, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${l.p}%`, borderRadius:50, background:l.color, transition:"width 0.8s ease" }} />
          </div>
        </div>
      ))}
      <div style={{ marginTop:"1rem", padding:"0.8rem 1rem", background:t.accentFade, borderRadius:12, fontSize:14, color:t.accent, fontWeight:600 }}>
        🎯 Häzirki derejäňiz: {levels[level].n} — {levels[level].p}% tamamlandy
      </div>
    </div>
  );
}

/* ─── Main App ────────────────────────────────────────────────────────────── */
export default function App() {
  const { t, dark, toggle } = useTheme();
  const [activeNav, setActiveNav]     = useState(0);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [expanded, setExpanded]       = useState(null);
  const [playing, setPlaying]         = useState(false);
  const [formSent, setFormSent]       = useState(false);
  const [form, setForm]               = useState({ name:"", email:"", msg:"" });

  const goTo = (id, i) => {
    scrollTo(id);
    setActiveNav(i);
    setMenuOpen(false);
  };

  const speakNiHao = () => {
    setPlaying(true);
    const u = new SpeechSynthesisUtterance("你好，欢迎学习中文，我是Kakajan老师");
    u.lang = "zh-CN"; u.rate = 0.8;
    u.onend = () => setPlaying(false);
    window.speechSynthesis.speak(u);
  };

  const sendForm = () => {
    setFormSent(true);
    setForm({ name:"", email:"", msg:"" });
    setTimeout(() => setFormSent(false), 4500);
  };

  const root = { fontFamily:"'Outfit', sans-serif", background:t.bg, color:t.text, minHeight:"100vh", transition:"background 0.3s, color 0.3s", overflowX:"hidden" };

  return (
    <div style={root}>
      <FontLoader />
      <style>{`
        @keyframes hFloat { from{transform:translateY(0) rotate(-4deg);} to{transform:translateY(-20px) rotate(4deg);} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(28px);} to{opacity:1;transform:translateY(0);} }
        @keyframes popIn  { from{opacity:0;transform:scale(0.88);} to{opacity:1;transform:scale(1);} }
        @keyframes pulse  { 0%,100%{transform:scale(1);} 50%{transform:scale(1.06);} }
        @keyframes spin   { to{transform:rotate(360deg);} }
        @keyframes lineSweep { from{width:0;} to{width:100%;} }
        * { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-thumb { background:${t.accent}; border-radius:3px; }
        .hvr:hover { transform:translateY(-5px) !important; box-shadow:0 18px 48px rgba(200,14,42,.18) !important; }
        .nhvr:hover { color:${t.accent} !important; }
        .btnp:hover { opacity:.86; transform:translateY(-2px); }
        .btns:hover { background:${t.accent} !important; color:#fff !important; }
        .mcard:hover { border-color:${t.accent} !important; }
        .social:hover { transform:translateY(-3px); box-shadow:0 8px 28px rgba(0,0,0,.12); }
      `}</style>

      {/* ══ NAVBAR ════════════════════════════════════════════════════════════ */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, background: dark ? "rgba(13,9,8,.93)" : "rgba(248,245,242,.93)", backdropFilter:"blur(18px)", borderBottom:`1px solid ${t.border}`, padding:"0 1.5rem" }}>
        <div style={{ maxWidth:1160, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:66 }}>
          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }} onClick={() => goTo("home", 0)}>
            <div style={{ width:38, height:38, background:t.accent, borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Noto Serif SC',serif", color:"#fff", fontSize:20, fontWeight:900, boxShadow:`0 4px 14px ${t.accent}44` }}>中</div>
            <div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:900, fontSize:18, color:t.text, lineHeight:1 }}>Teacher Kakajan</div>
              <div style={{ fontSize:10, color:t.sub, letterSpacing:1 }}>HYTAÝ DİLİ AKADEMIÝASY</div>
            </div>
          </div>

          {/* Desktop links */}
          <div style={{ display:"flex", gap:"1.8rem", alignItems:"center" }}>
            {NAV.map((n, i) => (
              <button key={i} className="nhvr" onClick={() => goTo(NAV_IDS[i], i)}
                style={{ background:"none", border:"none", cursor:"pointer", fontWeight: activeNav===i ? 700 : 500, color: activeNav===i ? t.accent : t.text, fontSize:14, transition:"color 0.2s", position:"relative" }}>
                {n}
                {activeNav===i && <span style={{ position:"absolute", bottom:-4, left:0, right:0, height:2, background:t.accent, borderRadius:2 }} />}
              </button>
            ))}
            <button onClick={toggle} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:"50%", width:36, height:36, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>
              {dark ? "☀️" : "🌙"}
            </button>
            <button className="btnp" onClick={() => goTo("contact", 5)}
              style={{ background:t.accent, color:"#fff", border:"none", borderRadius:50, padding:"0.5rem 1.4rem", fontWeight:700, cursor:"pointer", fontSize:13, boxShadow:`0 6px 20px ${t.accent}44`, transition:"all 0.2s" }}>
              Sapak Bron Et
            </button>
          </div>

          {/* Mobile row */}
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <button onClick={toggle} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18 }}>{dark ? "☀️" : "🌙"}</button>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:26, color:t.text }}>☰</button>
          </div>
        </div>

        {menuOpen && (
          <div style={{ background:t.surface, borderTop:`1px solid ${t.border}`, padding:"1rem 1.5rem" }}>
            {NAV.map((n, i) => (
              <button key={i} onClick={() => goTo(NAV_IDS[i], i)}
                style={{ display:"block", width:"100%", textAlign:"left", background:"none", border:"none", cursor:"pointer", padding:"0.75rem 0", fontWeight:500, color: activeNav===i ? t.accent : t.text, fontSize:16, borderBottom:`1px solid ${t.border}` }}>
                {n}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section id="home" style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", paddingTop:80 }}>
        <FloatingBg t={t} />

        {/* decorative vertical line */}
        <div style={{ position:"absolute", left:"50%", top:0, bottom:0, width:1, background:`linear-gradient(to bottom, transparent, ${t.accent}22, transparent)`, pointerEvents:"none" }} />

        <div style={{ maxWidth:1160, margin:"0 auto", padding:"0 1.5rem", width:"100%", display:"grid", gridTemplateColumns:"1.1fr 0.9fr", gap:"3.5rem", alignItems:"center", position:"relative", zIndex:1 }}>
          {/* Left */}
          <div style={{ animation:"fadeUp 0.75s ease both" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:t.accentFade, border:`1px solid ${t.accent}30`, borderRadius:50, padding:"0.4rem 1.2rem", marginBottom:"1.5rem" }}>
              <span style={{ fontSize:18 }}>🇨🇳</span>
              <span style={{ color:t.accent, fontSize:12, fontWeight:700, letterSpacing:0.8 }}>Onlaýn HSK 1–5 — Ýazylmak açyk</span>
            </div>

            <h1 style={{ fontFamily:"'Cormorant Garamond', serif", fontSize:"clamp(2.8rem,6.5vw,5.2rem)", fontWeight:900, lineHeight:1.08, marginBottom:"1.4rem", color:t.text }}>
              Hytaý dilini{" "}
              <span style={{ color:t.accent, display:"inline-block", position:"relative" }}>
                Aňsat
                <span style={{ position:"absolute", bottom:2, left:0, right:0, height:3, background:t.gold, borderRadius:2 }} />
              </span>
              {" "}Öwreniň 🇨🇳
            </h1>

            <p style={{ fontSize:17, color:t.sub, lineHeight:1.75, marginBottom:"2rem", maxWidth:490 }}>
              HSK 1–5 taýýarlyk · Gepleşik · Grammatika · Gündelik hytaý dili
              <br />Sertifikat alan mugallym bilen onlaýn sapaklary.
            </p>

            <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:"2.5rem" }}>
              <button className="btnp" onClick={() => goTo("courses", 2)}
                style={{ background:t.accent, color:"#fff", border:"none", borderRadius:50, padding:"0.9rem 2.4rem", fontWeight:700, fontSize:16, cursor:"pointer", transition:"all 0.2s", boxShadow:`0 8px 28px ${t.accent}44` }}>
                Okuwa başla →
              </button>
              <button className="btns" onClick={() => goTo("contact", 5)}
                style={{ background:"transparent", color:t.text, border:`2px solid ${t.border}`, borderRadius:50, padding:"0.9rem 2.4rem", fontWeight:600, fontSize:16, cursor:"pointer", transition:"all 0.2s" }}>
                Habarlaş
              </button>
            </div>

            {/* Audio */}
            <button onClick={speakNiHao}
              style={{ display:"flex", alignItems:"center", gap:10, background:t.goldFade, border:`1px solid ${t.gold}44`, borderRadius:50, padding:"0.6rem 1.4rem", cursor:"pointer", fontWeight:600, color:t.text, fontSize:14, transition:"all 0.2s", animation: playing ? "pulse 0.6s infinite" : "none" }}>
              <span style={{ fontSize:20 }}>🔊</span>
              {playing ? "Oýnatylýar..." : "Hytaý dilinde 'Salam' eşit"}
            </button>

            {/* Stats */}
            <div style={{ display:"flex", gap:"2.5rem", marginTop:"2.5rem", flexWrap:"wrap" }}>
              {[["300+","Talyp"], ["98%","Geçiş derejesi"], ["5 dereje","HSK 1–5"], ["4.9★","Ortaça baha"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, fontWeight:900, color:t.accent }}>{n}</div>
                  <div style={{ fontSize:12, color:t.sub, marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — card */}
          <div style={{ animation:"popIn 0.8s ease 0.2s both", display:"flex", justifyContent:"center" }}>
            <div style={{ position:"relative", width:320 }}>
              {/* main card */}
              <div style={{ width:290, background: dark ? `linear-gradient(135deg, ${t.accent}26, ${t.gold}18)` : `linear-gradient(135deg, #fff8f8, #fffbf0)`, borderRadius:"28px 28px 28px 8px", border:`2px solid ${t.accent}25`, padding:"2.5rem 2rem", margin:"0 auto", textAlign:"center", boxShadow:`0 24px 64px ${t.accent}18` }}>
                <div style={{ width:100, height:100, borderRadius:"50%", background:`linear-gradient(135deg, ${t.accent}, ${t.gold})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:46, margin:"0 auto 1rem", boxShadow:`0 12px 36px ${t.accent}44` }}>👨‍🏫</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:900, color:t.text }}>Teacher Kakajan</div>
                <div style={{ color:t.sub, fontSize:13, marginTop:4, marginBottom:"1rem" }}>Hytaý dili mugallymy · HSK 1–5</div>
                <div style={{ display:"flex", gap:6, justifyContent:"center", flexWrap:"wrap", marginBottom:"1rem" }}>
                  {["普通话","HSK","汉字"].map(tag => (
                    <span key={tag} style={{ background:t.accentFade, color:t.accent, borderRadius:50, padding:"0.25rem 0.75rem", fontFamily:"'Noto Serif SC',serif", fontSize:13, fontWeight:700 }}>{tag}</span>
                  ))}
                </div>
                <div style={{ display:"flex", justifyContent:"center", gap:2, marginBottom:"0.75rem" }}>
                  {[1,2,3,4,5].map(i => <span key={i} style={{ color:t.gold, fontSize:17 }}>★</span>)}
                </div>
                <div style={{ color:t.sub, fontSize:13 }}>40+ ýurtdan 300+ talyp</div>
              </div>
              {/* floating badge */}
              <div style={{ position:"absolute", top:-18, right:-8, width:58, height:58, background:t.accent, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Noto Serif SC',serif", fontSize:28, color:"#fff", boxShadow:`0 8px 24px ${t.accent}55`, animation:"hFloat 3s ease-in-out infinite alternate" }}>中</div>
              {/* small floating card */}
              <div style={{ position:"absolute", bottom:-16, left:-14, background:t.surface, border:`1px solid ${t.border}`, borderRadius:14, padding:"0.6rem 1rem", fontSize:13, fontWeight:600, color:t.text, boxShadow:`0 8px 24px rgba(0,0,0,.10)`, whiteSpace:"nowrap" }}>
                🔴 Onlaýn sapak geçýär
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ═════════════════════════════════════════════════════════════ */}
      <Sec id="about" t={t} style={{ background:t.surface }}>
        <Heading t={t} tag="Mugallym barada" title="Teacher Kakajan kim?" sub="Hytaý dilini sertifikat alan mugallym bilen öwreniň — ýönekeý, düşnükli we gyzykly usulda." />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:"4rem", alignItems:"center" }}>
          {/* portrait */}
          <div style={{ textAlign:"center" }}>
            <div style={{ width:180, height:180, borderRadius:"50%", background:`linear-gradient(135deg, ${t.accent}, ${t.gold})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:72, margin:"0 auto 1.5rem", boxShadow:`0 16px 48px ${t.accent}33` }}>👨‍🏫</div>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24, fontWeight:900, color:t.text }}>Kakajan</div>
            <div style={{ color:t.sub, marginTop:4, fontSize:14 }}>Hytaý dili mugallymy</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", marginTop:"1rem" }}>
              {["HSK Sertifikaty","10+ ýyl","Pekinde okapdyr","300+ talyp"].map(b => (
                <span key={b} style={{ background:t.accentFade, color:t.accent, borderRadius:50, padding:"0.3rem 0.8rem", fontSize:12, fontWeight:600 }}>{b}</span>
              ))}
            </div>
          </div>
          {/* bio */}
          <div>
            <div style={{ background:t.accentFade, border:`1px solid ${t.accent}25`, borderLeft:`4px solid ${t.accent}`, borderRadius:"0 14px 14px 0", padding:"1.2rem 1.5rem", marginBottom:"1.8rem" }}>
              <p style={{ fontSize:17, color:t.text, lineHeight:1.75, fontStyle:"italic" }}>
                "Salam! Men Teacher Kakajan. Men size hytaý dilini aňsat, düşnükli we gyzykly usulda öwrederin."
              </p>
            </div>
            <div style={{ display:"grid", gap:"1.4rem" }}>
              {[
                { icon:"🎓", title:"HSK Sertifikat mugallymy",   text:"Hanban tarapyndan ähli HSK derejelerini okamaga we taýýarlamaga ygtyýarlanan mugallym." },
                { icon:"🌍", title:"2014-nji ýyldan bäri",        text:"40+ ýurtdan talyplary öwretmekde 10 ýyldan gowrak tejribe. Türkmenistandan Ýaponiýa çenli!" },
                { icon:"💡", title:"Ýönekeý, Gurluşly Usul",     text:"Çylşyrymly grammatikany ýönekeý ülňülere böldürýärin. Hiç bir bulaşyklyk — diňe düşnükli ädimler." },
                { icon:"❤️", title:"Her talybym ýeke-täk",        text:"Her talybym öz öwreniş stiline uýgunlaşýaryn. Men siziň ösüşiňize wagt we üns berýärin." },
              ].map(({ icon, title, text }) => (
                <div key={title} style={{ display:"flex", gap:"1rem", alignItems:"flex-start" }}>
                  <div style={{ fontSize:26, minWidth:38 }}>{icon}</div>
                  <div>
                    <div style={{ fontWeight:700, color:t.text, marginBottom:4, fontSize:15 }}>{title}</div>
                    <div style={{ color:t.sub, lineHeight:1.7, fontSize:14 }}>{text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Sec>

      {/* ══ COURSES ═══════════════════════════════════════════════════════════ */}
      <Sec id="courses" t={t}>
        <Heading t={t} tag="HSK Kurslar" title="Derejeňizi saýlaň" sub="Hytaý dil syýahatyňyzyň her tapgyry üçin gurluşly, maksatly kurslar." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(290px, 1fr))", gap:"1.4rem" }}>
          {HSK.map((c, i) => (
            <div key={i} className="hvr" onClick={() => setExpanded(expanded===i ? null : i)}
              style={{ background:t.card, border:`2px solid ${expanded===i ? c.color : t.border}`, borderRadius:20, padding:"1.8rem", cursor:"pointer", transition:"all 0.28s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"0.9rem" }}>
                <div>
                  <div style={{ fontSize:30 }}>{c.emoji}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:900, color:t.text, marginTop:5 }}>{c.level}</div>
                </div>
                <span style={{ background:c.color+"22", color:c.color, borderRadius:50, padding:"0.25rem 0.8rem", fontSize:13, fontWeight:700 }}>{c.weeks}</span>
              </div>
              <p style={{ color:t.sub, fontSize:14, lineHeight:1.7, marginBottom:"1rem" }}>{c.desc}</p>
              {expanded === i && (
                <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:"1rem", animation:"fadeUp 0.3s ease" }}>
                  {[["📚","Sözlük",c.vocab],["📖","Grammatika",c.grammar],["🗣️","Gepleşik",c.speaking],["✅","Maksat","HSK synagyny geç"]].map(([ic,lb,vl]) => (
                    <div key={lb} style={{ display:"flex", gap:10, marginBottom:8, alignItems:"flex-start" }}>
                      <span style={{ fontSize:15 }}>{ic}</span>
                      <div>
                        <span style={{ fontWeight:700, color:t.text, fontSize:13 }}>{lb}: </span>
                        <span style={{ color:t.sub, fontSize:13 }}>{vl}</span>
                      </div>
                    </div>
                  ))}
                  <button onClick={e => { e.stopPropagation(); goTo("contact",5); }}
                    style={{ marginTop:"1rem", background:c.color, color:"#fff", border:"none", borderRadius:50, padding:"0.6rem 1.4rem", fontWeight:700, cursor:"pointer", width:"100%", fontSize:14 }}>
                    {c.level} Kursuna ýazyl
                  </button>
                </div>
              )}
              {expanded !== i && <div style={{ color:t.sub, fontSize:12, textAlign:"right" }}>Jikme-jikler üçin basyň ↓</div>}
            </div>
          ))}
        </div>
      </Sec>

      {/* ══ METHODS ═══════════════════════════════════════════════════════════ */}
      <Sec id="methods" t={t} style={{ background:t.surface }}>
        <Heading t={t} tag="Öwreniş Usullary" title="Men Nädip Öwredýärin" sub="Mandarin dilini çalt özleşdirýän döwrebap, subut edilen usullar." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(270px, 1fr))", gap:"1.4rem", marginBottom:"4rem" }}>
          {METHODS.map((m, i) => (
            <div key={i} className="hvr mcard" style={{ background:t.card, border:`2px solid ${t.border}`, borderRadius:20, padding:"2rem", transition:"all 0.28s" }}>
              <div style={{ fontSize:38, marginBottom:"1rem" }}>{m.icon}</div>
              <h3 style={{ fontWeight:700, fontSize:16, color:t.text, marginBottom:"0.6rem" }}>{m.title}</h3>
              <p style={{ color:t.sub, fontSize:14, lineHeight:1.7 }}>{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Quiz */}
        <Heading t={t} tag="Mini Test" title="Hytaý diliňizi synap görüň!" sub="Häzirki derejeňizi ölçemek üçin 4 sany çalt sorag." />
        <Quiz t={t} />

        {/* Progress Tracker */}
        <div style={{ marginTop:"3.5rem", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"2rem" }}>
          <ProgressTracker t={t} />
          <BookingCalendar t={t} />
        </div>
      </Sec>

      {/* ══ RESULTS ═══════════════════════════════════════════════════════════ */}
      <Sec id="results" t={t}>
        <Heading t={t} tag="Talyp netijeleri" title="Hakyky Talyplar, Hakyky Üstünlikler" sub="Teacher Kakajan bilen ýüzlerçe talyp HSK synaglaryndan geçdi." />

        {/* Banner */}
        <div style={{ background:`linear-gradient(135deg, ${t.accent}, ${t.accentD})`, borderRadius:22, padding:"2.5rem", marginBottom:"3rem", textAlign:"center", color:"#fff" }}>
          <div style={{ display:"flex", justifyContent:"center", gap:"3rem", flexWrap:"wrap" }}>
            {[["300+","Öwredilen Talyp"],["98%","HSK Geçiş Derejesi"],["40+","Ýurt"],["4.9/5","Ortaça Baha"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:36, fontWeight:900 }}>{n}</div>
                <div style={{ opacity:.85, fontSize:14, marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(270px, 1fr))", gap:"1.4rem" }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className="hvr" style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:20, padding:"1.8rem", transition:"all 0.28s" }}>
              <div style={{ display:"flex", gap:2, marginBottom:"1rem" }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ color:t.gold, fontSize:16 }}>★</span>)}
              </div>
              <p style={{ color:t.text, fontSize:15, lineHeight:1.7, marginBottom:"1.5rem", fontStyle:"italic" }}>"{r.text}"</p>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:700, color:t.text, fontSize:14 }}>{r.name}</div>
                  <div style={{ color:t.sub, fontSize:13 }}>{r.flag} Türkmenistan</div>
                </div>
                <span style={{ background:t.accentFade, color:t.accent, borderRadius:50, padding:"0.25rem 0.75rem", fontSize:12, fontWeight:700 }}>{r.level}</span>
              </div>
            </div>
          ))}
        </div>
      </Sec>

      {/* ══ CONTACT ═══════════════════════════════════════════════════════════ */}
      <Sec id="contact" t={t} style={{ background:t.surface }}>
        <Heading t={t} tag="Habarlaşmak" title="Onlaýn Sapaklara Ýazylyň" sub="Habarlaşmak üçin aşakdaky kontaktlarymyz arkaly bize ýüz tutuň." />

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3rem", alignItems:"start" }}>
          {/* Contacts */}
          <div>
            <h3 style={{ fontWeight:700, color:t.text, marginBottom:"1.5rem", fontSize:18 }}>📞 Habarlaşmak üçin:</h3>
            <div style={{ display:"grid", gap:"1rem" }}>
              {[
                { icon:"💚", label:"WeChat",    value:"berkeliyew_m",  color:"#07C160", sub:"WeChat ID" },
                { icon:"📱", label:"Telefon",   value:"+99363529942",  color:"#1976D2", sub:"Jaň et" },
                { icon:"💬", label:"WhatsApp",  value:"+99363503815",  color:"#25D366", sub:"Habar ýaz" },
                { icon:"📲", label:"IMO",       value:"+99363529942",  color:"#0099FF", sub:"IMO arkaly" },
              ].map(({ icon, label, value, color, sub }) => (
                <div key={label} className="social" style={{ display:"flex", alignItems:"center", gap:"1rem", background:t.card, border:`1.5px solid ${t.border}`, borderRadius:16, padding:"1.1rem 1.3rem", textDecoration:"none", transition:"all 0.22s", cursor:"pointer" }}>
                  <div style={{ width:48, height:48, borderRadius:14, background:color+"22", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, color:t.text, fontSize:15 }}>{label}</div>
                    <div style={{ color:color, fontWeight:600, fontSize:14, marginTop:2 }}>{value}</div>
                    <div style={{ color:t.sub, fontSize:12 }}>{sub}</div>
                  </div>
                  <div style={{ color:t.sub, fontSize:20 }}>→</div>
                </div>
              ))}
            </div>

            {/* Big contact CTA */}
            <div style={{ marginTop:"1.5rem", background:`linear-gradient(135deg, ${t.accent}, ${t.accentD})`, borderRadius:18, padding:"1.8rem", color:"#fff", textAlign:"center" }}>
              <div style={{ fontSize:36, marginBottom:"0.5rem" }}>🇨🇳</div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:900, marginBottom:"0.4rem" }}>Hytaý dili öwrenmäge taýynmysyňyz?</div>
              <div style={{ opacity:.85, fontSize:14, marginBottom:"1.2rem" }}>Birinji synag sapagyny mugt alyň!</div>
              <div style={{ background:"rgba(255,255,255,0.18)", borderRadius:12, padding:"0.6rem 1rem", fontSize:15, fontWeight:700 }}>WeChat: berkeliyew_m</div>
            </div>
          </div>

          {/* Form */}
          <div style={{ background:t.card, border:`1.5px solid ${t.border}`, borderRadius:22, padding:"2rem" }}>
            <h3 style={{ fontWeight:700, color:t.text, marginBottom:"1.5rem", fontSize:18 }}>✉️ Habar ýollaň</h3>
            {formSent ? (
              <div style={{ textAlign:"center", padding:"2.5rem 1rem" }}>
                <div style={{ fontSize:52 }}>✅</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:900, fontSize:22, color:t.text, margin:"0.8rem 0 0.4rem" }}>Habar iberildi!</div>
                <div style={{ color:t.sub, fontSize:14 }}>Teacher Kakajan 24 sagadyň içinde siziň bilen habarlaşar 🙏</div>
              </div>
            ) : (
              <div style={{ display:"grid", gap:"1rem" }}>
                {[["Adyňyz","name","Adyňyz we familýaňyz","text"],["E-poçta","email","e-poçtaňyz@mail.com","email"]].map(([lb,k,ph,tp]) => (
                  <div key={k}>
                    <label style={{ display:"block", fontWeight:600, color:t.text, fontSize:13, marginBottom:6 }}>{lb}</label>
                    <input type={tp} placeholder={ph} value={form[k]}
                      onChange={e => setForm(f => ({ ...f, [k]:e.target.value }))}
                      style={{ width:"100%", background:t.surface, border:`1.5px solid ${t.border}`, borderRadius:11, padding:"0.75rem 1rem", color:t.text, fontSize:15, outline:"none", fontFamily:"'Outfit',sans-serif" }} />
                  </div>
                ))}
                <div>
                  <label style={{ display:"block", fontWeight:600, color:t.text, fontSize:13, marginBottom:6 }}>Habaruňyz</label>
                  <textarea rows={4} placeholder="Häzirki derejeňizi we maksadyňyzy aýdyň..." value={form.msg}
                    onChange={e => setForm(f => ({ ...f, msg:e.target.value }))}
                    style={{ width:"100%", background:t.surface, border:`1.5px solid ${t.border}`, borderRadius:11, padding:"0.75rem 1rem", color:t.text, fontSize:15, outline:"none", resize:"vertical", fontFamily:"'Outfit',sans-serif" }} />
                </div>
                <button className="btnp" onClick={sendForm}
                  style={{ background:t.accent, color:"#fff", border:"none", borderRadius:12, padding:"0.9rem", fontWeight:700, fontSize:16, cursor:"pointer", transition:"all 0.2s", boxShadow:`0 6px 20px ${t.accent}44` }}>
                  Habar Ýollaň 🚀
                </button>
              </div>
            )}
          </div>
        </div>
      </Sec>

      {/* ══ FOOTER ════════════════════════════════════════════════════════════ */}
      <footer style={{ background: dark ? "#060404" : "#110B0B", color:"#9C8880", padding:"3rem 1.5rem" }}>
        <div style={{ maxWidth:1160, margin:"0 auto", textAlign:"center" }}>
          <div style={{ fontFamily:"'Noto Serif SC',serif", fontSize:38, color:"#CC0E2A", marginBottom:"0.4rem" }}>中文</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", color:"#F3EDEA", fontSize:22, fontWeight:900, marginBottom:"0.4rem" }}>Teacher Kakajan</div>
          <div style={{ fontSize:13, marginBottom:"1.5rem" }}>HSK 1–5 · Onlaýn Hytaý Dili Sapaklary · Türkmenistan</div>

          <div style={{ display:"flex", justifyContent:"center", gap:"1.8rem", flexWrap:"wrap", marginBottom:"1.5rem" }}>
            {NAV.map((n, i) => (
              <button key={i} onClick={() => goTo(NAV_IDS[i], i)} style={{ background:"none", border:"none", color:"#9C8880", cursor:"pointer", fontSize:13 }}>{n}</button>
            ))}
          </div>

          <div style={{ display:"flex", justifyContent:"center", gap:"1.5rem", flexWrap:"wrap", marginBottom:"2rem", fontSize:14 }}>
            <span>💚 WeChat: berkeliyew_m</span>
            <span>📱 +99363529942</span>
            <span>💬 WhatsApp: +99363503815</span>
          </div>

          <div style={{ borderTop:"1px solid #2E1A1A", paddingTop:"1.5rem", fontSize:12 }}>
            © 2024 Teacher Kakajan · Ähli hukuklar goragly · Bütin dünýädäki hytaý dili öwrenijiler üçin ❤️
          </div>
        </div>
      </footer>
    </div>
  );
}
