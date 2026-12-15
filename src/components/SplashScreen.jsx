// Opening animation: a teacher walks into the classroom, raises the pointer at the blackboard,
// the title is written in chalk, and the students look on. Tap anywhere to skip.
// Total runtime ≈ 4.2s (App.jsx closes it). Respects "reduce motion".
export default function SplashScreen({onSkip}) {
  const students=[
    {x:48, shirt:"#6366f1", hair:"#1e293b", skin:"#e8b996"},
    {x:114,shirt:"#ec4899", hair:"#451a03", skin:"#f1c9a5"},
    {x:180,shirt:"#10b981", hair:"#0f172a", skin:"#d9a577", hand:true},
    {x:246,shirt:"#f59e0b", hair:"#292524", skin:"#e8b996"},
    {x:312,shirt:"#0ea5e9", hair:"#422006", skin:"#f1c9a5"},
  ];
  return (
    <div onClick={onSkip} className="sp-root" style={{position:"fixed",inset:0,zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",background:"radial-gradient(ellipse at 50% 22%,#312e81 0%,#1e1b4b 45%,#0b0a1f 100%)",overflow:"hidden"}}>
      <style>{`
        .sp-root{animation:spFadeOut .45s ease 3.75s forwards}
        @keyframes spFadeOut{to{opacity:0}}
        .sp-scene{animation:spIn .5s ease both}
        @keyframes spIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}

        .sp-walker{animation:spWalk 1.7s cubic-bezier(.25,.6,.35,1) .3s both}
        @keyframes spWalk{from{transform:translateX(-380px)}to{transform:translateX(0)}}
        .sp-bob{animation:spBob .42s ease-in-out .3s 4}
        @keyframes spBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
        .sp-leg{transform-box:fill-box;transform-origin:50% 0%}
        .sp-legL{animation:spLegA .42s ease-in-out .3s 4}
        .sp-legR{animation:spLegB .42s ease-in-out .3s 4}
        @keyframes spLegA{0%,100%{transform:rotate(0)}25%{transform:rotate(24deg)}75%{transform:rotate(-24deg)}}
        @keyframes spLegB{0%,100%{transform:rotate(0)}25%{transform:rotate(-24deg)}75%{transform:rotate(24deg)}}
        .sp-point{transform-box:fill-box;transform-origin:50% 0%;animation:spPoint .5s ease 2s both}
        @keyframes spPoint{from{transform:rotate(0)}to{transform:rotate(104deg)}}

        .sp-clipRect{transform-box:fill-box;transform-origin:0% 50%;animation:spWrite 1s steps(14,end) 2.35s both}
        @keyframes spWrite{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        .sp-fade1{animation:spFade .5s ease 2.2s both}
        .sp-underline{stroke-dasharray:240;stroke-dashoffset:240;animation:spDraw .5s ease 3.25s forwards}
        @keyframes spDraw{to{stroke-dashoffset:0}}
        .sp-tag{animation:spFade .6s ease 3.1s both}
        @keyframes spFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}

        .sp-stu{animation:spRise .6s cubic-bezier(.2,.9,.3,1.2) both}
        @keyframes spRise{from{opacity:0;transform:translateY(70px)}to{opacity:1;transform:translateY(0)}}
        .sp-nod{animation:spNod 1.6s ease-in-out 1.6s infinite}
        @keyframes spNod{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
        .sp-hand{transform-box:fill-box;transform-origin:50% 100%;animation:spHand .5s ease 3s both}
        @keyframes spHand{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .sp-dust{animation:spDust 2.2s ease-in-out 2.4s infinite}
        @keyframes spDust{0%,100%{opacity:.15}50%{opacity:.5}}
        .sp-skip{animation:spFade .5s ease 1s both}

        @media (prefers-reduced-motion:reduce){
          .sp-root,.sp-scene,.sp-walker,.sp-bob,.sp-leg,.sp-point,.sp-clipRect,.sp-fade1,.sp-underline,.sp-tag,.sp-stu,.sp-nod,.sp-hand,.sp-dust{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important}
          .sp-root{animation-delay:2.4s!important;animation-duration:.4s!important}
        }
      `}</style>

      <svg className="sp-scene" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid meet" style={{width:"100%",height:"100%",maxWidth:480,display:"block"}} role="img" aria-label="A teacher walks into a classroom and writes LectureTrack on the blackboard while students watch">
        <defs>
          <linearGradient id="spBoard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f4d40"/><stop offset="1" stopColor="#0f2f27"/></linearGradient>
          <linearGradient id="spWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b7793b"/><stop offset="1" stopColor="#7a4a1d"/></linearGradient>
          <linearGradient id="spFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2563"/><stop offset="1" stopColor="#14123a"/></linearGradient>
          <radialGradient id="spLight" cx="50%" cy="0%" r="80%"><stop offset="0" stopColor="#fde68a" stopOpacity=".28"/><stop offset="1" stopColor="#fde68a" stopOpacity="0"/></radialGradient>
          <clipPath id="spChalkClip"><rect className="sp-clipRect" x="34" y="150" width="220" height="70"/></clipPath>
        </defs>

        {/* Back wall + floor */}
        <rect x="0" y="0" width="360" height="330" fill="#262366" opacity=".55"/>
        <rect x="0" y="330" width="360" height="310" fill="url(#spFloor)"/>
        <rect x="0" y="326" width="360" height="6" fill="#facc15" opacity=".35"/>
        <polygon points="40,0 320,0 360,330 0,330" fill="url(#spLight)"/>

        {/* Wall clock */}
        <g transform="translate(318,52)">
          <circle r="16" fill="#fff7ed" stroke="#d6a45a" strokeWidth="3"/>
          <line x1="0" y1="0" x2="0" y2="-10" stroke="#334155" strokeWidth="2" strokeLinecap="round"/>
          <line x1="0" y1="0" x2="7" y2="2" stroke="#334155" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Blackboard */}
        <rect x="16" y="96" width="328" height="190" rx="10" fill="url(#spWood)"/>
        <rect x="26" y="106" width="308" height="170" rx="6" fill="url(#spBoard)"/>
        <rect x="26" y="106" width="308" height="170" rx="6" fill="none" stroke="rgba(255,255,255,.08)"/>
        <rect x="40" y="284" width="280" height="8" rx="3" fill="#8b5a2b"/>
        <rect x="60" y="280" width="22" height="5" rx="2" fill="#f8fafc"/>
        <rect x="88" y="281" width="14" height="4" rx="2" fill="#fde68a"/>

        {/* Chalk content */}
        <g fill="#f1f5f9" fontFamily="'Segoe Print','Bradley Hand','Comic Sans MS',cursive">
          <text className="sp-fade1" x="44" y="136" fontSize="13" opacity=".7" fill="#a7f3d0">Today's Lecture</text>
          <text className="sp-fade1" x="236" y="136" fontSize="12" opacity=".55" fill="#bfdbfe">Σ  π  ∫  F = ma</text>
          <g clipPath="url(#spChalkClip)">
            <text x="140" y="196" fontSize="34" fontWeight="700" textAnchor="middle" letterSpacing=".5" fontFamily="'Segoe Print','Bradley Hand','Comic Sans MS','Marker Felt',cursive,sans-serif">LectureTrack</text>
          </g>
          <path className="sp-underline" d="M44 212 Q 100 222 142 212 T 238 212" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round"/>
          <circle className="sp-dust" cx="104" cy="260" r="2" fill="#f8fafc"/>
          <circle className="sp-dust" cx="150" cy="250" r="1.5" fill="#f8fafc"/>
        </g>

        {/* Teacher (feet at y = 330, ends at x = 296) */}
        <g transform="translate(296,330)">
          <g className="sp-walker">
            <g className="sp-bob">
              {/* shadow */}
              <ellipse cx="0" cy="3" rx="30" ry="6" fill="#000" opacity=".3"/>
              {/* legs */}
              <g className="sp-leg sp-legL"><rect x="-15" y="-82" width="13" height="78" rx="5" fill="#1e293b"/><ellipse cx="-9" cy="-3" rx="11" ry="5" fill="#0b1220"/></g>
              <g className="sp-leg sp-legR"><rect x="2" y="-82" width="13" height="78" rx="5" fill="#1e293b"/><ellipse cx="9" cy="-3" rx="11" ry="5" fill="#0b1220"/></g>
              {/* back arm holding book */}
              <rect x="20" y="-130" width="10" height="46" rx="5" fill="#4338ca"/>
              <rect x="14" y="-92" width="26" height="20" rx="3" fill="#b91c1c"/>
              <rect x="16" y="-90" width="22" height="3" fill="#fecaca"/>
              <circle cx="25" cy="-82" r="5" fill="#f1c9a5"/>
              {/* torso: blazer, shirt, tie */}
              <path d="M-24 -134 Q0 -142 24 -134 L22 -76 L-22 -76 Z" fill="#4f46e5"/>
              <path d="M-8 -138 L0 -112 L8 -138 Z" fill="#f8fafc"/>
              <path d="M-3 -126 L3 -126 L5 -96 L0 -90 L-5 -96 Z" fill="#facc15"/>
              {/* head */}
              <rect x="-5" y="-146" width="10" height="10" fill="#e8b996"/>
              <circle cx="0" cy="-158" r="17" fill="#f1c9a5"/>
              <path d="M-17 -160 Q-16 -178 0 -177 Q16 -178 17 -160 Q8 -168 0 -167 Q-8 -168 -17 -160 Z" fill="#1f2937"/>
              <g stroke="#1e293b" strokeWidth="1.6" fill="none"><circle cx="-6.5" cy="-157" r="4.6"/><circle cx="6.5" cy="-157" r="4.6"/><line x1="-2" y1="-157" x2="2" y2="-157"/></g>
              <circle cx="-6.5" cy="-157" r="1.3" fill="#1e293b"/><circle cx="6.5" cy="-157" r="1.3" fill="#1e293b"/>
              <path d="M-5 -149 Q0 -145 5 -149" stroke="#9a3412" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
              {/* pointing arm + stick (pivot at shoulder) */}
              <g className="sp-point">
                <rect x="-32" y="-132" width="10" height="46" rx="5" fill="#4338ca"/>
                <circle cx="-27" cy="-84" r="5" fill="#f1c9a5"/>
                <line x1="-27" y1="-84" x2="-27" y2="-26" stroke="#facc15" strokeWidth="3" strokeLinecap="round"/>
              </g>
            </g>
          </g>
        </g>

        {/* Tagline + loader */}
        <text className="sp-tag" x="180" y="388" textAnchor="middle" fontSize="15" fontWeight="700" fill="#e0e7ff" fontFamily="system-ui,-apple-system,Segoe UI,sans-serif" letterSpacing=".4">Track every hour. Teach with clarity.</text>

        {/* Students (seen from behind) + desks */}
        {students.map((s,i)=>(
          <g key={s.x} transform={`translate(${s.x},0)`}>
            <g className="sp-stu" style={{animationDelay:`${0.15+i*0.12}s`}}>
              <g className="sp-nod" style={{animationDelay:`${1.6+i*0.17}s`}}>
                {s.hand&&<g className="sp-hand"><rect x="22" y="478" width="8" height="42" rx="4" fill={s.shirt}/><circle cx="26" cy="474" r="6" fill={s.skin}/></g>}
                <path d="M-26 560 Q-24 520 0 516 Q24 520 26 560 Z" fill={s.shirt}/>
                <circle cx="0" cy="496" r="19" fill={s.skin}/>
                <path d="M-19 494 Q-18 474 0 474 Q18 474 19 494 Q10 486 0 487 Q-10 486 -19 494 Z" fill={s.hair}/>
                <path d="M-19 494 Q-19 510 0 512 Q19 510 19 494 Q19 484 0 484 Q-19 484 -19 494 Z" fill={s.hair}/>
              </g>
              <rect x="-34" y="552" width="68" height="14" rx="5" fill="#6b4423"/>
              <rect x="-34" y="552" width="68" height="4" rx="2" fill="#a16a35"/>
            </g>
          </g>
        ))}
        <rect x="0" y="568" width="360" height="72" fill="#0b0a1f" opacity=".55"/>
        <text className="sp-skip" x="180" y="612" textAnchor="middle" fontSize="11" fontWeight="600" fill="#a5b4fc" opacity=".7" fontFamily="system-ui,-apple-system,Segoe UI,sans-serif">Tap to skip</text>
      </svg>
    </div>
  );
}
