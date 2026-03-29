import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   EASY-TO-EDIT CONFIG  ← change only here
───────────────────────────────────────── */
const CONFIG = {
  groomName:    "Aathavan M",
  brideName:    "Sandhiya E",
  eventDate:    "2026-05-18T18:00:00+05:30", // ISO date-time
  displayDate:  "18 May 2026",
  displayDay:   "Monday",
  displayTime:  "6:00 PM",
  venueName:    "Vellieswarar Kovil",
  venueAddress: "Manapakkam, Chennai — Shiva's Grace 🔱",
  mapsLink:     "https://maps.app.goo.gl/9FVL1Hte7qe2x2Gm6",
  waNumber:     "919025862751",   // country code + number, no + or spaces
  familyNames:  "AATHAVAN & SANDHIYA FAMILIES",
};

/* WhatsApp message templates */
function buildWaMsgs(name) {
  const n = name || "Ungal peyar";
  return {
    yes:  `💍 Vanakkam! Naan *${n}*.\nAathavan & Sandhiya Nischayathartha Vizhaavukku *vandhu aasirvadippean*! 🎉\n${CONFIG.displayDate} — ready aa irukkean! ✨`,
    busy: `💍 Vanakkam! Naan *${n}*.\nRomba busy... aana *varuven* 😅\nAathavan & Sandhiya engagement-ku paakalaam!`,
    vip:  `👑 Vanakkam! Naan *${n}*.\nVIP guest aa *confirm* pannureen!\nAathavan & Sandhiya engagement-ku kaattirkiren! 🌟`,
  };
}
function waHref(msg) {
  return `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(msg)}`;
}

/* Confetti helper */
function spawnConfetti() {
  const colors = ["#e8c98a","#f0d6c8","#c9a84c","#f9c4b0","#ffe0b2","#f8bbd0","#25d366","#ffd700"];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement("div");
    const size = 7 + Math.random() * 7;
    el.style.cssText = `
      position:fixed; top:-10px; z-index:9999; pointer-events:none;
      left:${Math.random() * 100}vw;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? "50%" : "3px"};
      opacity:1;
      animation:confFall ${2.5 + Math.random() * 2}s linear ${Math.random() * 0.6}s forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}

/* ─── Countdown hook ─── */
function useCountdown(isoDate) {
  const [t, setT] = useState({ days:"--", hours:"--", mins:"--", secs:"--", done:false });
  useEffect(() => {
    const target = new Date(isoDate).getTime();
    function pad(n) { return String(n).padStart(2,"0"); }
    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) { setT({ done:true }); return; }
      setT({
        days:  pad(Math.floor(diff / 86400000)),
        hours: pad(Math.floor((diff % 86400000) / 3600000)),
        mins:  pad(Math.floor((diff % 3600000)  / 60000)),
        secs:  pad(Math.floor((diff % 60000)    / 1000)),
        done:  false,
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isoDate]);
  return t;
}

/* ═══════════════════════════════════════
   COVER SCREEN
═══════════════════════════════════════ */
function Cover({ onOpen }) {
  const [leanDone, setLeanDone] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setLeanDone(true), 5500);
    return () => clearTimeout(id);
  }, []);

  return (
    <div onClick={onOpen} style={css.cover}>
      <style>{coverKeyframes}</style>

      {/* Ripple rings */}
      {[220,340,480,620].map((s,i) => (
        <div key={i} style={{
          ...css.cvRing,
          width:s, height:s,
          animationDelay:`${i*0.6}s`,
          borderStyle: i===1?"dashed":"solid",
          borderColor: `rgba(201,168,76,${[.18,.12,.07,.04][i]})`,
        }}/>
      ))}

      <div style={css.cvMandala}>🌸</div>
      <div style={css.cvFrame}/>

      {/* Petals */}
      <CoverPetals />

      {/* Content */}
      <div style={css.cvContent}>
        <div style={{...css.cvLabel, animation:"cvFadeUp .9s ease .3s both"}}>✦ &nbsp; NISCHAYATHARTHA VIZHA &nbsp; ✦</div>

        {/* Couple scene */}
        <div style={css.cvScene}>
          <span style={{...css.cvGroom, ...(leanDone?css.groomLean:{})}}>🤵</span>
          <span style={{...css.cvBride, ...(leanDone?css.brideLean:{})}}>👰</span>
          <span style={{...css.cvRingEx, ...(leanDone?css.ringFloat:{})}}>💍</span>
          <span style={css.cvHearts}>💛 💍 💛</span>
        </div>

        <div style={{...css.cvNameA, animation:"cvFadeUp 1s ease 1s both"}}>{CONFIG.groomName}</div>
        <div style={{...css.cvAnd,   animation:"cvFadeUp 1s ease 1.2s both"}}>— weds —</div>
        <div style={{...css.cvNameB, animation:"cvFadeUp 1s ease 1.4s both"}}>{CONFIG.brideName}</div>
        <div style={{...css.cvDivider, animation:"cvFadeUp 1s ease 1.6s both"}}/>
        <div style={{...css.cvDate,  animation:"cvFadeUp 1s ease 1.7s both"}}>{CONFIG.displayDate} · {CONFIG.displayDay} · {CONFIG.displayTime}</div>
        <div style={{...css.cvTap,   animation:"cvFadeUp 1s ease 2s both, tapBlink 2s ease 2.5s infinite"}}>✦ &nbsp; TAP TO OPEN INVITATION &nbsp; ✦</div>
      </div>
    </div>
  );
}

function CoverPetals() {
  const petals = useRef([]);
  if (!petals.current.length) {
    const emojis = ["🌸","🌺","🌼","💮","✿"];
    for (let i=0;i<20;i++) petals.current.push({
      emoji: emojis[Math.floor(Math.random()*emojis.length)],
      left:  Math.random()*100,
      dur:   8+Math.random()*10,
      delay: Math.random()*14,
      size:  10+Math.random()*14,
    });
  }
  return (
    <>
      {petals.current.map((p,i) => (
        <div key={i} style={{
          position:"absolute", top:-30, opacity:0, fontSize:p.size,
          left:`${p.left}%`,
          animation:`cvPetalFall ${p.dur}s linear ${p.delay}s infinite`,
        }}>{p.emoji}</div>
      ))}
    </>
  );
}

/* ═══════════════════════════════════════
   MAIN INVITATION CARD
═══════════════════════════════════════ */
function MainPage({ visible }) {
  const cd = useCountdown(CONFIG.eventDate);
  const [rsvpName, setRsvpName]   = useState("");
  const [rsvpMsg,  setRsvpMsg]    = useState("");
  const [rsvpClicked, setRsvpClicked] = useState("");
  const [waName, setWaName]       = useState("");
  const [waPanelOpen, setWaPanelOpen] = useState(false);
  const [nameError, setNameError] = useState(false);

  // Sync WA name from RSVP name
  function handleRsvp(type) {
    if (!rsvpName.trim()) {
      setNameError(true);
      setTimeout(() => setNameError(false), 2000);
      return;
    }
    if (!waName) setWaName(rsvpName.trim());
    setRsvpClicked(type);
    const msgs = {
      yes:  `🎉 Ayyo superaa, ${rsvpName}! Ungalukkaaga special seat ready da! Saapadu extra veppom! 😄🍽️`,
      busy: `😂 ${rsvpName}, busy-a irukeenga... aana varuveenganu theriyum! Ready-a irukkom! 🫶`,
      vip:  `👑 ${rsvpName} VIP guest! Red carpet podanom pola irukku! Welcome-a vaanga! 🌟✨`,
    };
    setRsvpMsg(msgs[type]);
    spawnConfetti();
  }

  const waMsgs = buildWaMsgs(waName || rsvpName);

  return (
    <div style={{...css.mainPage, opacity: visible?1:0, transition:"opacity .7s ease .2s"}}>
      <style>{mainKeyframes}</style>

      {/* Background petals */}
      <MainPetals active={visible} />

      <div style={css.card}>
        <div style={css.cardBorder}/>
        <div style={css.cardBody}>
          {/* Corner brackets */}
          <div style={css.cornerTL}/><div style={css.cornerTR}/>
          <div style={css.cornerBL}/><div style={css.cornerBR}/>
          <div style={css.topBand}/>
          <div style={css.watermark}>🌸</div>

          <div style={css.inner}>
            {/* Lace top */}
            <div style={{...css.laceTop, animation:"fadeUp .8s ease 1s both"}}>
              {"🌸✦💮✦🌸".split("").map((c,i)=><span key={i} style={{animation:`lacePulse 2s ease ${i*.3}s infinite`}}>{c}</span>)}
            </div>

            <p style={{...css.blessing, animation:"fadeUp .8s ease 1.1s both"}}>✝️ ☪️ 🕉️</p>

            {/* Ring ripple */}
            <div style={{...css.ringWrap, animation:"fadeUp .8s ease 1.2s both"}}>
              {[0,.8,1.6].map((d,i)=><div key={i} style={{...css.ringRipple, animationDelay:`${d}s`}}/>)}
              <span style={css.ringEmoji}>💍</span>
            </div>

            <p style={{...css.eventLabel, animation:"fadeUp .8s ease 1.35s both"}}>✦ NISCHAYATHARTHA VIZHA ✦</p>

            <div style={{...css.namesBlock, animation:"fadeUp .8s ease 1.5s both"}}>
              <span style={css.nameG}>{CONFIG.groomName}</span>
              <span style={css.nameAnd}>— weds —</span>
              <span style={css.nameB}>{CONFIG.brideName}</span>
            </div>

            <div style={{...css.divider, animation:"fadeUp .8s ease 1.6s both"}}><span style={css.dividerMid}>🪷</span></div>

            {/* Details */}
            <div style={{...css.detailsGrid, animation:"fadeUp .8s ease 1.85s both"}}>
              {[
                {icon:"📅", lbl:"Date", val:CONFIG.displayDate},
                {icon:"🌅", lbl:"Day",  val:CONFIG.displayDay},
                {icon:"🕕", lbl:"Time", val:CONFIG.displayTime},
              ].map(d=>(
                <div key={d.lbl} style={css.dBox}>
                  <div style={css.dIcon}>{d.icon}</div>
                  <div style={css.dLbl}>{d.lbl}</div>
                  <div style={css.dVal}>{d.val}</div>
                </div>
              ))}
            </div>

            {/* Countdown */}
            <div style={{...css.countdownWrap, animation:"fadeUp .8s ease 1.92s both"}}>
              <div style={css.countdownLabel}>⏳ &nbsp; TIME UNTIL THE BIG DAY &nbsp; ⏳</div>
              {cd.done ? (
                <div style={css.cdDone}>🎉 Vizha naala vandhuchu! Vanga, celebrate panrom! 🎊</div>
              ) : (
                <div style={css.countdownGrid}>
                  {[["cd-days",cd.days,"DAYS"],["cd-hours",cd.hours,"HOURS"],["cd-mins",cd.mins,"MINS"],["cd-secs",cd.secs,"SECS"]].map(([k,v,l])=>(
                    <div key={k} style={css.countdownUnit}>
                      <div style={css.countdownNum}>{v}</div>
                      <div style={css.countdownUnitLbl}>{l}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Venue */}
            <div style={{...css.venueWrap, animation:"fadeUp .8s ease 2.0s both"}}>
              <span style={css.venueIcon}>🛕</span>
              <div>
                <div style={css.venueLbl}>✦ Sacred Venue ✦</div>
                <div style={css.venueName}>{CONFIG.venueName}</div>
                <div style={css.venueSub}>{CONFIG.venueAddress}</div>
              </div>
            </div>

            {/* Map button */}
            <a href={CONFIG.mapsLink} target="_blank" rel="noopener noreferrer" style={{...css.mapBtn, animation:"fadeUp .8s ease 2.05s both"}}>
              <span style={css.mapBtnIcon}>📍</span>
              <div style={{flex:1, textAlign:"left"}}>
                <span style={css.mapBtnTitle}>Get Directions — Google Maps</span>
                <span style={css.mapBtnSub}>{CONFIG.venueName}, {CONFIG.venueAddress.split("—")[0].trim()}</span>
              </div>
              <span style={css.mapBtnArrow}>→</span>
            </a>

            <div style={{...css.gpsBadge, animation:"fadeUp .8s ease 2.1s both"}}>
              🗺️ GPS potathalum, kolam paathu vandhuruvenga! 😄
            </div>

            {/* Note */}
            <div style={{...css.noteBox, animation:"fadeUp .8s ease 2.25s both"}}>
              <p style={css.noteText}>
                Engaloda <span style={css.noteHi}>Nischayathartha Vizhaavukku</span><br/>
                ungalai anbu udanE azhaikirOm! 🌸<br/><br/>
                <span style={css.noteHi}>Naangale busy illai</span> — seekiram vaanga,<br/>
                bless pannunga, saapiduvom, santhoshapaduvom! 🎉<br/><br/>
                Ungal <span style={css.noteHi}>smile dhaan</span> engaloda mElE gift! 💛
              </p>
            </div>

            {/* RSVP */}
            <div style={{...css.rsvpSection, animation:"fadeUp .8s ease 2.45s both"}}>
              <p style={css.rsvpLabel}>✦ RSVP — CONFIRM PANNUNGA ✦</p>
              <input
                style={{...css.rsvpInput, borderColor: nameError?"#c07a5a":"rgba(201,168,76,.6)"}}
                type="text" maxLength={40}
                placeholder={nameError ? "Peyar illama confirm panna mudiyaathu! 🙏" : "Ungal peyar sollunga... 🌸"}
                value={rsvpName}
                onChange={e=>setRsvpName(e.target.value)}
              />
              <div style={css.rsvpBtns}>
                {[
                  {type:"yes", label:"Aama Vaaren! 🎉"},
                  {type:"busy",label:"Romba busy... aana varuven! 😅"},
                  {type:"vip", label:"VIP la irukken, varuven! 👑"},
                ].map(b=>(
                  <button key={b.type}
                    style={{...css.rsvpBtn, ...(rsvpClicked===b.type?css.rsvpBtnClicked:{})}}
                    onClick={()=>handleRsvp(b.type)}
                  >{b.label}</button>
                ))}
              </div>
              {rsvpMsg && (
                <div style={css.rsvpResponse}>{rsvpMsg}</div>
              )}
            </div>

            {/* WhatsApp */}
            <div style={{...css.waSect, animation:"fadeUp .8s ease 2.55s both"}}>
              <p style={css.waLabel}>✦ REPLY ON WHATSAPP ✦</p>
              <button style={css.waMainBtn} onClick={()=>setWaPanelOpen(o=>!o)}>
                <span style={{fontSize:28}}>💬</span>
                <div style={{flex:1, textAlign:"left"}}>
                  <span style={css.waBtnTitle}>WHATSAPP – LA REPLY PANNUNGA</span>
                  <span style={css.waBtnSub}>Ungal confirm direct ah anupunga!</span>
                </div>
                <span style={{fontSize:18, marginLeft:"auto"}}>▾</span>
              </button>

              {waPanelOpen && (
                <div style={css.waPanel}>
                  <input
                    style={css.waNameInput}
                    type="text" maxLength={40}
                    placeholder="Ungal peyar (optional)... 🌸"
                    value={waName}
                    onChange={e=>setWaName(e.target.value)}
                  />
                  {[
                    {id:"yes",  emoji:"🎉", label:"Aama vaaren! Seat ready panunga! 😄"},
                    {id:"busy", emoji:"😅", label:"Romba busy... aana niraiya try pannuven!"},
                    {id:"vip",  emoji:"👑", label:"VIP guest — confirm varuven! 🌟"},
                  ].map(o=>(
                    <a key={o.id} href={waHref(waMsgs[o.id])} target="_blank" rel="noopener noreferrer" style={css.waOpt}>
                      <span style={{fontSize:20}}>{o.emoji}</span>
                      <span>{o.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{...css.footer, animation:"fadeUp .8s ease 2.65s both"}}>
              <div style={css.footerSign}>With Love ♡</div>
              <div style={css.footerSub}>✦ {CONFIG.familyNames} ✦</div>
            </div>
          </div>

          <div style={css.bottomBand}/>
        </div>
      </div>
    </div>
  );
}

function MainPetals({ active }) {
  const petals = useRef([]);
  if (!petals.current.length) {
    const emojis = ["🌸","🌺","🌼","💮","✿"];
    for (let i=0;i<22;i++) petals.current.push({
      emoji: emojis[Math.floor(Math.random()*emojis.length)],
      left:  Math.random()*100,
      dur:   7+Math.random()*9,
      delay: Math.random()*10,
      size:  10+Math.random()*12,
    });
  }
  if (!active) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      {petals.current.map((p,i)=>(
        <div key={i} style={{
          position:"absolute", top:-30, opacity:0, fontSize:p.size,
          left:`${p.left}%`,
          animation:`petalFall ${p.dur}s linear ${p.delay}s infinite`,
        }}>{p.emoji}</div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════
   ROOT APP
═══════════════════════════════════════ */
export default function App() {
  const [opened, setOpened] = useState(false);
  const [coverVisible, setCoverVisible] = useState(true);

  function openCard() {
    setCoverVisible(false);
    setTimeout(() => {
      setOpened(true);
      spawnConfetti();
    }, 850);
  }

  return (
    <div style={{ minHeight:"100vh", background:"#1a0a00", overflow:"hidden" }}>
      <style>{globalStyles}</style>
      {coverVisible && <Cover onOpen={openCard} />}
      <MainPage visible={opened} />
    </div>
  );
}

/* ═══════════════════════════════════════
   STYLES (JS objects)
═══════════════════════════════════════ */
const gold = "#c9a84c";
const champagne = "#e8c98a";
const rose = "#c07a5a";
const textDark = "#3a2a1a";
const textMid  = "#6b4c2a";
const textLight = "#a07850";

const css = {
  /* Cover */
  cover: {
    position:"fixed", inset:0, zIndex:1000,
    display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
    background:"radial-gradient(ellipse at 50% 30%,#2e1200 0%,#1a0800 60%,#0d0400 100%)",
    overflow:"hidden", cursor:"pointer",
  },
  cvRing: {
    position:"absolute", borderRadius:"50%",
    border:"1px solid", animation:"cvRingPulse 4s ease-in-out infinite",
  },
  cvMandala: {
    position:"absolute", fontSize:260, opacity:.035, color:gold,
    animation:"cvMandala 40s linear infinite", pointerEvents:"none",
  },
  cvFrame: {
    position:"absolute", inset:18,
    border:"1px solid rgba(201,168,76,.22)",
    borderRadius:8, pointerEvents:"none",
    animation:"cvFrame 4s ease-in-out infinite",
  },
  cvContent: {
    position:"relative", zIndex:2,
    display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:0,
  },
  cvLabel: {
    fontFamily:"'Cinzel',serif", fontSize:8, letterSpacing:5,
    color:champagne, marginBottom:20,
  },
  cvScene: {
    position:"relative", width:280, height:160, marginBottom:14,
    animation:"cvFadeUp 1s ease .5s both",
  },
  cvGroom: {
    position:"absolute", bottom:0, left:20,
    fontSize:80, lineHeight:1,
    animation:"groomWalk 1.6s cubic-bezier(.4,0,.2,1) .8s both",
    filter:"drop-shadow(0 0 12px rgba(201,168,76,.35))",
  },
  groomLean: { animation:"groomLean 2s ease-in-out infinite" },
  cvBride: {
    position:"absolute", bottom:0, right:20,
    fontSize:80, lineHeight:1,
    animation:"brideWalk 1.6s cubic-bezier(.4,0,.2,1) .8s both",
    filter:"drop-shadow(0 0 12px rgba(192,122,90,.4))",
  },
  brideLean: { animation:"brideLean 2s ease-in-out infinite" },
  cvRingEx: {
    position:"absolute", bottom:80, left:"50%",
    transform:"translateX(-50%)",
    fontSize:42, lineHeight:1, opacity:0,
    animation:"ringExchange 1.8s cubic-bezier(.34,1.56,.64,1) 2.4s forwards",
    filter:"drop-shadow(0 0 18px rgba(201,168,76,.9))", zIndex:3,
  },
  ringFloat: { animation:"ringFloat 3s ease-in-out infinite" },
  cvHearts: {
    position:"absolute", bottom:50, left:"50%",
    transform:"translateX(-50%)",
    fontSize:14, opacity:0, whiteSpace:"nowrap", letterSpacing:4,
    animation:"heartsBloom 1.2s ease 4.2s forwards",
  },
  cvNameA: {
    fontFamily:"'Pinyon Script',cursive", fontSize:76,
    color:"#fff8f0", lineHeight:.95,
    textShadow:"0 0 40px rgba(201,168,76,.45)",
  },
  cvAnd: {
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:13, letterSpacing:8, color:gold, margin:"6px 0",
  },
  cvNameB: {
    fontFamily:"'Pinyon Script',cursive", fontSize:76,
    color:"#ffd0b8", lineHeight:.95,
    textShadow:"0 0 40px rgba(192,122,90,.5)",
  },
  cvDivider: {
    width:140, height:1, margin:"18px auto",
    background:"linear-gradient(90deg,transparent,#e8c98a,#c9a84c,#e8c98a,transparent)",
  },
  cvDate: {
    fontFamily:"'Cormorant Garamond',serif", fontSize:15,
    color:champagne, letterSpacing:3,
  },
  cvTap: {
    fontFamily:"'Cinzel',serif", fontSize:8, letterSpacing:4,
    color:"rgba(201,168,76,.7)", marginTop:22,
  },

  /* Main page */
  mainPage: {
    minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
    padding:"36px 16px",
    background:`
      radial-gradient(ellipse at 15% 10%,rgba(232,201,138,.18) 0%,transparent 50%),
      radial-gradient(ellipse at 85% 90%,rgba(192,122,90,.14) 0%,transparent 50%),
      linear-gradient(160deg,#f9f0e0 0%,#f3e5cc 30%,#eedcc0 60%,#f5e8d5 100%)
    `,
  },
  card: {
    position:"relative", width:"100%", maxWidth:540, zIndex:1,
    animation:"cardIn 1.2s cubic-bezier(.22,1,.36,1) .2s both",
  },
  cardBorder: {
    position:"absolute", inset:-1.5, borderRadius:20,
    background:"linear-gradient(135deg,#e8c98a,#f5d9b0,#c9a84c,#e8c98a)",
    backgroundSize:"300% 300%",
    animation:"borderFlow 5s ease infinite", zIndex:-1,
  },
  cardBody: {
    background:"linear-gradient(180deg,#fdf6e8 0%,#fdf0d8 40%,#fdf6e8 100%)",
    borderRadius:18, overflow:"hidden", position:"relative",
  },
  cornerTL: { position:"absolute", top:12, left:12, width:60, height:60, borderTop:"2px solid rgba(201,168,76,.35)", borderLeft:"2px solid rgba(201,168,76,.35)", borderRadius:"8px 0 0 0" },
  cornerTR: { position:"absolute", top:12, right:12, width:60, height:60, borderTop:"2px solid rgba(201,168,76,.35)", borderRight:"2px solid rgba(201,168,76,.35)", borderRadius:"0 8px 0 0" },
  cornerBL: { position:"absolute", bottom:12, left:12, width:60, height:60, borderBottom:"2px solid rgba(201,168,76,.35)", borderLeft:"2px solid rgba(201,168,76,.35)", borderRadius:"0 0 0 8px" },
  cornerBR: { position:"absolute", bottom:12, right:12, width:60, height:60, borderBottom:"2px solid rgba(201,168,76,.35)", borderRight:"2px solid rgba(201,168,76,.35)", borderRadius:"0 0 8px 0" },
  topBand: {
    height:10, position:"relative", zIndex:2,
    background:"linear-gradient(90deg,#f0d6c8,#e8c98a,#c9a84c,#e8c98a,#f0d6c8)",
    backgroundSize:"200% 100%", animation:"bandMove 3s linear infinite",
  },
  bottomBand: {
    height:10, position:"relative", zIndex:2,
    background:"linear-gradient(90deg,#f0d6c8,#e8c98a,#c9a84c,#e8c98a,#f0d6c8)",
    backgroundSize:"200% 100%", animation:"bandMove 3s linear infinite", marginTop:10,
  },
  watermark: {
    position:"absolute", top:"50%", left:"50%",
    transform:"translate(-50%,-50%)",
    fontSize:260, opacity:.04, pointerEvents:"none",
    animation:"wmSpin 60s linear infinite", color:gold, lineHeight:1, zIndex:0,
  },
  inner: { padding:"10px 44px 36px", position:"relative", zIndex:3, textAlign:"center" },
  laceTop: {
    display:"flex", justifyContent:"center", gap:6,
    padding:"16px 0 0", fontSize:18, color:champagne,
  },
  blessing: {
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:12.5, color:textLight, letterSpacing:1, marginBottom:18,
  },
  ringWrap: { position:"relative", display:"inline-block", marginBottom:14 },
  ringRipple: {
    position:"absolute", top:"50%", left:"50%",
    transform:"translate(-50%,-50%)",
    width:56, height:56, borderRadius:"50%",
    border:"1.5px solid #e8c98a", opacity:0,
    animation:"rippleOut 2.5s ease-out infinite",
  },
  ringEmoji: {
    fontSize:42, position:"relative", zIndex:1, display:"block",
    animation:"rFloat 3s ease-in-out infinite",
  },
  eventLabel: {
    fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:4,
    color:textLight, marginBottom:20,
  },
  namesBlock: { marginBottom:8 },
  nameG: { fontFamily:"'Pinyon Script',cursive", fontSize:62, color:textDark, lineHeight:1, display:"block" },
  nameAnd: {
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:15, color:gold, letterSpacing:6, display:"block", margin:"6px 0",
  },
  nameB: { fontFamily:"'Pinyon Script',cursive", fontSize:62, color:rose, lineHeight:1, display:"block" },
  divider: {
    display:"flex", alignItems:"center", gap:10,
    margin:"20px auto", maxWidth:300,
  },
  dividerMid: { fontSize:15, color:champagne },
  detailsGrid: {
    display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
    gap:10, marginBottom:14,
  },
  dBox: {
    background:"linear-gradient(145deg,rgba(253,243,228,.9),rgba(249,237,213,.9))",
    border:"1px solid rgba(201,168,76,.3)", borderRadius:12,
    padding:"14px 6px", cursor:"default",
  },
  dIcon: { fontSize:22, marginBottom:5 },
  dLbl: { fontFamily:"'Cinzel',serif", fontSize:7, letterSpacing:2, color:textLight, marginBottom:4 },
  dVal: { fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontWeight:600, color:textDark, lineHeight:1.3 },
  countdownWrap: {
    background:"linear-gradient(135deg,#2a1200,#3d1c08)",
    border:"1px solid rgba(201,168,76,.4)",
    borderRadius:16, padding:"18px 12px 14px",
    marginBottom:14, position:"relative", overflow:"hidden",
  },
  countdownLabel: {
    fontFamily:"'Cinzel',serif", fontSize:7.5, letterSpacing:3,
    color:champagne, marginBottom:12,
  },
  countdownGrid: { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 },
  countdownUnit: { display:"flex", flexDirection:"column", alignItems:"center", gap:3 },
  countdownNum: {
    fontFamily:"'Cormorant Garamond',serif", fontWeight:600,
    fontSize:32, color:"#fff8f0", lineHeight:1,
    textShadow:"0 0 20px rgba(201,168,76,.4)",
    minWidth:44, textAlign:"center",
  },
  countdownUnitLbl: {
    fontFamily:"'Cinzel',serif", fontSize:6, letterSpacing:2,
    color:champagne, opacity:.7,
  },
  cdDone: {
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:16, color:champagne, padding:"8px 0",
  },
  venueWrap: {
    background:"linear-gradient(135deg,rgba(253,240,224,.95),rgba(249,232,208,.95))",
    border:"1px solid rgba(201,168,76,.3)", borderRadius:14,
    padding:"16px 18px", marginBottom:12,
    display:"flex", alignItems:"center", gap:14, textAlign:"left",
  },
  venueIcon: { fontSize:32, flexShrink:0, animation:"pinBob 2.5s ease-in-out infinite" },
  venueLbl: { fontFamily:"'Cinzel',serif", fontSize:7.5, letterSpacing:2, color:textLight, marginBottom:4 },
  venueName: { fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:600, color:textDark, lineHeight:1.2 },
  venueSub: { fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:12, color:textLight, marginTop:3 },
  mapBtn: {
    display:"flex", alignItems:"center", gap:12,
    background:"linear-gradient(135deg,rgba(255,248,238,.96),rgba(253,240,220,.96))",
    border:"1.5px solid #e8c98a", borderRadius:14,
    padding:"13px 18px", marginBottom:12,
    textDecoration:"none", color:textDark,
  },
  mapBtnIcon: { fontSize:26, animation:"pinBob 2.5s ease-in-out infinite" },
  mapBtnTitle: { display:"block", fontFamily:"'Cinzel',serif", fontSize:10, letterSpacing:2, color:textLight, marginBottom:3 },
  mapBtnSub: { display:"block", fontFamily:"'Cormorant Garamond',serif", fontSize:15, fontWeight:600, color:textDark },
  mapBtnArrow: { fontSize:20, color:gold },
  gpsBadge: {
    display:"inline-flex", alignItems:"center", gap:6,
    background:"rgba(254,243,226,.9)", border:"1px dashed #e8c98a",
    borderRadius:30, padding:"5px 16px",
    fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:12,
    color:textMid, marginBottom:16,
  },
  noteBox: {
    background:"linear-gradient(135deg,rgba(253,246,235,.95),rgba(249,237,218,.95))",
    borderLeft:`3px solid ${champagne}`,
    borderRadius:"0 14px 14px 0", padding:"16px 20px",
    marginBottom:20, textAlign:"left",
  },
  noteText: { fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:15, color:textMid, lineHeight:1.85 },
  noteHi: { color:rose, fontStyle:"normal", fontWeight:600 },
  rsvpSection: { marginBottom:20 },
  rsvpLabel: { fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:3, color:textLight, marginBottom:12 },
  rsvpInput: {
    width:"100%", padding:"11px 18px",
    border:"1.5px solid rgba(201,168,76,.6)", borderRadius:30,
    background:"rgba(253,246,235,.9)",
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:15, color:textDark, outline:"none",
    textAlign:"center", marginBottom:14, boxSizing:"border-box",
  },
  rsvpBtns: { display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" },
  rsvpBtn: {
    fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontStyle:"italic",
    padding:"10px 22px", borderRadius:30,
    border:"1.5px solid #e8c98a",
    background:"rgba(253,246,235,.9)", color:textDark,
    cursor:"pointer",
  },
  rsvpBtnClicked: { background:"linear-gradient(135deg,#e8c98a,#f0d6c8)", borderColor:gold },
  rsvpResponse: {
    marginTop:12, padding:"10px 18px", borderRadius:12,
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:15,
    color:textDark,
    background:"linear-gradient(135deg,rgba(253,243,224,.97),rgba(249,232,208,.97))",
    border:"1px solid rgba(201,168,76,.3)",
  },
  waSect: { marginBottom:20 },
  waLabel: { fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:3, color:textLight, marginBottom:12 },
  waMainBtn: {
    display:"flex", alignItems:"center", gap:12, width:"100%",
    padding:"14px 20px", borderRadius:14, border:"none",
    background:"linear-gradient(135deg,#25d366,#128c4e)",
    color:"#fff", cursor:"pointer",
    fontFamily:"'Cormorant Garamond',serif", fontSize:15, fontWeight:600,
    boxShadow:"0 4px 20px rgba(37,211,102,.3)",
  },
  waBtnTitle: { display:"block", fontFamily:"'Cinzel',serif", fontSize:9, letterSpacing:2, fontWeight:400, opacity:.9 },
  waBtnSub: { display:"block", fontSize:14, fontStyle:"italic", marginTop:2, opacity:.85 },
  waPanel: { marginTop:10, display:"flex", flexDirection:"column", gap:8 },
  waNameInput: {
    width:"100%", padding:"10px 16px", borderRadius:30,
    border:"1.5px solid rgba(37,211,102,.4)",
    background:"rgba(240,253,244,.9)",
    fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic",
    fontSize:14, color:"#1a5c33", outline:"none",
    marginBottom:10, textAlign:"center", boxSizing:"border-box",
  },
  waOpt: {
    display:"flex", alignItems:"center", gap:10,
    padding:"12px 16px", borderRadius:12,
    border:"1.5px solid rgba(37,211,102,.3)",
    background:"linear-gradient(135deg,rgba(240,253,244,.96),rgba(220,252,231,.96))",
    textDecoration:"none", color:"#1a5c33",
    fontFamily:"'Cormorant Garamond',serif", fontSize:14, fontStyle:"italic",
  },
  footer: { textAlign:"center" },
  footerSign: { fontFamily:"'Pinyon Script',cursive", fontSize:32, color:rose, marginBottom:4 },
  footerSub: { fontFamily:"'Cinzel',serif", fontSize:7.5, letterSpacing:2.5, color:textLight },
};

/* ═══════════════════════════════════════
   GLOBAL STYLES & KEYFRAMES
═══════════════════════════════════════ */
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Cinzel:wght@400;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'EB Garamond', serif; overflow-x: hidden; }
  @keyframes confFall {
    0%   { opacity:1; transform:translateY(0) rotate(0deg); }
    100% { opacity:0; transform:translateY(110vh) rotate(720deg); }
  }
`;

const coverKeyframes = `
  @keyframes cvRingPulse  { 0%,100%{transform:scale(1);}  50%{transform:scale(1.03);} }
  @keyframes cvMandala    { to{transform:rotate(360deg);} }
  @keyframes cvFrame      { 0%,100%{border-color:rgba(201,168,76,.22);} 50%{border-color:rgba(201,168,76,.55);} }
  @keyframes cvPetalFall  { 0%{opacity:0;transform:translateY(0) rotate(0deg);} 10%{opacity:.7;} 90%{opacity:.4;} 100%{opacity:0;transform:translateY(110vh) rotate(540deg);} }
  @keyframes cvFadeUp     { from{opacity:0;transform:translateY(18px);} to{opacity:1;transform:translateY(0);} }
  @keyframes tapBlink     { 0%,100%{opacity:.4;} 50%{opacity:1;} }
  @keyframes groomWalk    { from{transform:translateX(-60px) scale(.8);opacity:0;} to{transform:translateX(0) scale(1);opacity:1;} }
  @keyframes brideWalk    { from{transform:translateX(60px) scale(.8);opacity:0;} to{transform:translateX(0) scale(1);opacity:1;} }
  @keyframes ringExchange { 0%{opacity:0;transform:translateX(-50%) translateY(30px) scale(.3) rotate(-45deg);} 60%{opacity:1;transform:translateX(-50%) translateY(-18px) scale(1.25) rotate(12deg);} 100%{opacity:1;transform:translateX(-50%) translateY(0px) scale(1) rotate(0deg);} }
  @keyframes heartsBloom  { 0%{opacity:0;transform:translateX(-50%) scale(.2);} 70%{opacity:1;transform:translateX(-50%) scale(1.3);} 100%{opacity:1;transform:translateX(-50%) scale(1);} }
  @keyframes ringFloat    { 0%,100%{transform:translateX(-50%) translateY(0) rotate(-6deg);} 50%{transform:translateX(-50%) translateY(-10px) rotate(6deg);} }
  @keyframes groomLean    { 0%,100%{transform:rotate(0deg);} 50%{transform:rotate(5deg);} }
  @keyframes brideLean    { 0%,100%{transform:rotate(0deg);} 50%{transform:rotate(-5deg);} }
`;

const mainKeyframes = `
  @keyframes cardIn       { from{opacity:0;transform:translateY(32px) scale(.96);} to{opacity:1;transform:translateY(0) scale(1);} }
  @keyframes borderFlow   { 0%,100%{background-position:0% 50%;} 50%{background-position:100% 50%;} }
  @keyframes bandMove     { from{background-position:0% 0;} to{background-position:200% 0;} }
  @keyframes wmSpin       { to{transform:translate(-50%,-50%) rotate(360deg);} }
  @keyframes lacePulse    { 0%,100%{transform:scale(1);opacity:.7;} 50%{transform:scale(1.2);opacity:1;} }
  @keyframes rippleOut    { 0%{transform:translate(-50%,-50%) scale(.5);opacity:.9;} 100%{transform:translate(-50%,-50%) scale(3);opacity:0;} }
  @keyframes rFloat       { 0%,100%{transform:translateY(0) rotate(-6deg);} 50%{transform:translateY(-8px) rotate(6deg);} }
  @keyframes pinBob       { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-6px);} }
  @keyframes petalFall    { 0%{opacity:0;transform:translateY(0) rotate(0deg) scale(.6);} 10%{opacity:.9;} 90%{opacity:.6;} 100%{opacity:0;transform:translateY(110vh) rotate(540deg) scale(1);} }
  @keyframes fadeUp       { from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:translateY(0);} }
`;
