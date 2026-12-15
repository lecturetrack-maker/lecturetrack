import { GraduationCap } from "lucide-react";

// Opening splash.
// - Normal days: the original LectureTrack splash (purple gradient, graduation-cap icon).
// - December: same splash, but with a starry night sky, falling snow, a Santa hat on the icon
//   and Santa's sleigh flying across the screen. It returns to normal automatically in January.
const isDecember=()=>{ try{ return new Date().getMonth()===11; }catch{ return false; } };
export const splashDuration=()=>isDecember()?3800:2200;

// Deterministic pseudo-random so stars and snow are stable between renders
const rnd=(i,k)=>{ const x=Math.sin(i*12.9898+k*78.233)*43758.5453; return x-Math.floor(x); };
const STARS=Array.from({length:46},(_,i)=>({left:rnd(i,1)*100,top:rnd(i,2)*62,size:1+rnd(i,3)*2.2,delay:rnd(i,4)*3,dur:1.6+rnd(i,5)*2}));
const BIG_STARS=[{left:14,top:12},{left:82,top:20},{left:60,top:7},{left:30,top:34},{left:90,top:42}];
const FLAKES=Array.from({length:34},(_,i)=>({left:rnd(i,6)*100,size:3+rnd(i,7)*5,dur:5+rnd(i,8)*5,delay:-rnd(i,9)*9,dx:(rnd(i,10)-.5)*60,op:.55+rnd(i,11)*.45}));

function Reindeer({x,y,lead}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <path d="M-10 6 L-14 22 M-4 7 L-6 22 M8 7 L10 22 M13 6 L17 20" stroke="#6b3a14" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <ellipse cx="0" cy="0" rx="16" ry="8" fill="#92400e"/>
      <path d="M-15 -2 Q-22 -6 -21 2" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path d="M10 -4 L16 -12" stroke="#92400e" strokeWidth="6" strokeLinecap="round"/>
      <circle cx="18" cy="-12" r="6" fill="#a8531a"/>
      <path d="M16 -17 L13 -29 M14 -24 L8 -28 M19 -17 L24 -29 M22 -24 L28 -26" stroke="#e7cfa4" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <circle cx="20" cy="-14" r="1.2" fill="#1e1b4b"/>
      <circle cx="24" cy="-11" r="2.6" fill={lead?"#ef4444":"#3b1d0a"} className={lead?"xm-nose":undefined}/>
    </g>
  );
}

function Sleigh() {
  return (
    <svg viewBox="0 0 250 100" width="250" height="100" style={{display:"block",overflow:"visible"}} aria-hidden="true">
      {/* magic sparkle trail */}
      {[0,1,2,3,4].map(i=>(
        <circle key={i} className="xm-spark" style={{animationDelay:`${i*.18}s`}} cx={-8-i*16} cy={62+((i%2)*8-4)} r={3-i*.35} fill="#fde68a"/>
      ))}
      {/* runner */}
      <path d="M4 88 Q44 96 98 88 Q112 86 106 72" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
      <path d="M32 74 L32 88 M74 74 L74 90" stroke="#fbbf24" strokeWidth="2.5"/>
      {/* gift sack */}
      <ellipse cx="30" cy="44" rx="15" ry="13" fill="#92400e"/>
      <path d="M24 33 Q30 28 36 33" stroke="#fbbf24" strokeWidth="2.5" fill="none"/>
      <rect x="40" y="30" width="12" height="12" rx="2" fill="#22c55e"/><path d="M46 30 V42 M40 36 H52" stroke="#fde68a" strokeWidth="2"/>
      {/* Santa */}
      <circle cx="68" cy="42" r="14" fill="#ef4444"/>
      <rect x="55" y="44" width="26" height="4" fill="#1f2937"/><rect x="64" y="43.5" width="7" height="5" rx="1" fill="#fbbf24"/>
      <circle cx="68" cy="24" r="8.5" fill="#fcd5b0"/>
      <path d="M59.5 28 Q68 44 76.5 28 Q68 33 59.5 28 Z" fill="#fff"/>
      <path d="M58 22 Q67 0 80 17 Z" fill="#ef4444"/>
      <rect x="57" y="19.5" width="22" height="5" rx="2.5" fill="#fff"/>
      <circle cx="80" cy="15" r="3.6" fill="#fff"/>
      <circle cx="65" cy="24" r="1" fill="#1e1b4b"/><circle cx="71" cy="24" r="1" fill="#1e1b4b"/>
      {/* sleigh body */}
      <path d="M10 52 L104 52 Q108 76 86 78 L30 78 Q10 76 10 52 Z" fill="#dc2626"/>
      <path d="M10 52 L104 52 L103 58 L11 58 Z" fill="#fbbf24"/>
      <path d="M104 52 Q116 50 114 38" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" fill="none"/>
      {/* harness */}
      <path d="M106 62 Q140 56 162 60 L214 58" stroke="#fbbf24" strokeWidth="1.6" fill="none"/>
      <Reindeer x={168} y={58}/>
      <Reindeer x={220} y={56} lead/>
    </svg>
  );
}

export default function SplashScreen({onSkip}) {
  const xmas=isDecember();
  return (
    <div onClick={onSkip} style={{position:"fixed",inset:0,background:xmas?"linear-gradient(160deg,#0a0f2c 0%,#1e1b4b 45%,#4c1d95 100%)":"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#6366f1 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:999,overflow:"hidden"}}>
      <style>{`
        @keyframes popIn{0%{transform:scale(0.5);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
        @keyframes slideUp{0%{transform:translateY(30px);opacity:0}100%{transform:translateY(0);opacity:1}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        .splash-icon{animation:popIn .6s cubic-bezier(.175,.885,.32,1.275) forwards}
        .splash-title{animation:slideUp .5s ease .3s both}
        .splash-sub{animation:slideUp .5s ease .5s both}
        .splash-dot{animation:pulse 1.2s ease .8s infinite}
        ${xmas?`
        @keyframes xmTwinkle{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
        @keyframes xmFall{0%{transform:translate3d(0,-8vh,0)}100%{transform:translate3d(var(--dx),108vh,0)}}
        @keyframes xmFly{0%{transform:translateX(-290px)}100%{transform:translateX(calc(100vw + 40px))}}
        @keyframes xmBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-14px) rotate(2deg)}}
        @keyframes xmSpark{0%,100%{opacity:.2}50%{opacity:1}}
        @keyframes xmGlow{0%,100%{filter:drop-shadow(0 0 2px #ef4444)}50%{filter:drop-shadow(0 0 8px #f87171)}}
        @keyframes xmFadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .xm-star{position:absolute;border-radius:50%;background:#fff;animation:xmTwinkle ease-in-out infinite}
        .xm-big{position:absolute;color:#fde68a;animation:xmTwinkle 2.4s ease-in-out infinite}
        .xm-flake{position:absolute;top:0;border-radius:50%;background:#fff;animation:xmFall linear infinite;will-change:transform}
        .xm-fly{position:absolute;top:7%;left:0;animation:xmFly 3.4s cubic-bezier(.35,.1,.55,.95) .2s both;z-index:2}
        .xm-bob{animation:xmBob 1.1s ease-in-out infinite}
        .xm-spark{animation:xmSpark .7s ease-in-out infinite}
        .xm-nose{animation:xmGlow .8s ease-in-out infinite}
        .xm-greet{animation:xmFadeIn .6s ease 1.1s both}
        @media (prefers-reduced-motion:reduce){ .xm-flake,.xm-fly,.xm-bob{animation:none!important} .xm-fly{display:none} }
        `:""}
      `}</style>

      {xmas&&(
        <div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
          {/* moon */}
          <div style={{position:"absolute",top:"9%",right:"9%",width:34,height:34,borderRadius:"50%",boxShadow:"7px 4px 0 0 #fde68a",opacity:.9}}/>
          {/* stars */}
          {STARS.map((s,i)=><span key={i} className="xm-star" style={{left:`${s.left}%`,top:`${s.top}%`,width:s.size,height:s.size,animationDelay:`${s.delay}s`,animationDuration:`${s.dur}s`}}/>)}
          {BIG_STARS.map((s,i)=><span key={i} className="xm-big" style={{left:`${s.left}%`,top:`${s.top}%`,fontSize:14+(i%3)*4,animationDelay:`${i*.5}s`}}>✦</span>)}
          {/* snowy hills + pines */}
          <svg viewBox="0 0 360 120" preserveAspectRatio="none" style={{position:"absolute",left:0,right:0,bottom:0,width:"100%",height:"16%"}}>
            <path d="M0 70 Q60 30 130 62 T260 56 T360 48 V120 H0 Z" fill="#e0e7ff" opacity=".9"/>
            <path d="M0 92 Q80 58 170 86 T360 74 V120 H0 Z" fill="#fff"/>
          </svg>
          <svg viewBox="0 0 360 100" preserveAspectRatio="xMidYMax meet" style={{position:"absolute",left:0,right:0,bottom:"6%",width:"100%",height:"14%"}}>
            {[{x:30,s:1},{x:70,s:.7},{x:300,s:.9},{x:335,s:.65}].map((t,i)=>(
              <g key={i} transform={`translate(${t.x},${100-92*t.s}) scale(${t.s})`}>
                <rect x="-4" y="74" width="8" height="12" fill="#6b3a14"/>
                <path d="M0 0 L22 34 H-22 Z M0 24 L28 58 H-28 Z M0 46 L34 82 H-34 Z" fill="#166534"/>
                <path d="M0 0 L22 34 H-22 Z" fill="#15803d"/>
                <circle cx="-8" cy="28" r="2.5" fill="#fbbf24"/><circle cx="10" cy="52" r="2.5" fill="#ef4444"/><circle cx="-14" cy="70" r="2.5" fill="#60a5fa"/>
              </g>
            ))}
          </svg>
          {/* snowfall */}
          {FLAKES.map((f,i)=><span key={i} className="xm-flake" style={{left:`${f.left}%`,width:f.size,height:f.size,opacity:f.op,animationDuration:`${f.dur}s`,animationDelay:`${f.delay}s`,"--dx":`${f.dx}px`}}/>)}
          {/* Santa's sleigh crossing the sky */}
          <div className="xm-fly"><div className="xm-bob"><Sleigh/></div></div>
        </div>
      )}

      <div style={{position:"relative",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div className="splash-icon" style={{position:"relative",width:96,height:96,borderRadius:26,background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}>
          <GraduationCap size={52} color="#fff" strokeWidth={1.8}/>
          {xmas&&(
            <svg viewBox="0 0 60 50" width="52" height="43" style={{position:"absolute",top:-26,right:-14,transform:"rotate(14deg)"}} aria-hidden="true">
              <path d="M6 42 Q10 6 40 8 Q36 24 50 42 Z" fill="#ef4444"/>
              <rect x="3" y="38" width="50" height="10" rx="5" fill="#fff"/>
              <circle cx="42" cy="8" r="6" fill="#fff"/>
            </svg>
          )}
        </div>
        <div className="splash-title" style={{fontSize:36,fontWeight:900,color:"#fff",letterSpacing:"-1px",marginBottom:6}}>LectureTrack</div>
        <div className="splash-sub" style={{fontSize:15,color:"rgba(255,255,255,.7)",fontWeight:600,marginBottom:xmas?14:40}}>Track every hour. Teach with clarity.</div>
        {xmas&&<div className="xm-greet" style={{fontSize:14,color:"#fde68a",fontWeight:800,letterSpacing:".5px",marginBottom:26}}>🎄 Merry Christmas &amp; Happy New Year 🎄</div>}
        <div className="splash-dot" style={{width:8,height:8,background:"rgba(255,255,255,.6)",borderRadius:"50%"}}/>
      </div>
    </div>
  );
}
