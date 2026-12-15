
import { GraduationCap } from "lucide-react";

const isDecember = () => new Date().getMonth() === 11;

export const splashDuration = () => isDecember() ? 4500 : 2200;

const snow = Array.from({ length: 35 }, (_, i) => ({
  left: (i * 37.7) % 100,
  delay: -(i % 9),
  duration: 5 + (i % 6),
  size: 3 + (i % 4)
}));

export default function SplashScreen({ onSkip }) {
  const xmas = isDecember();

  return (
    <div
      onClick={onSkip}
      className={xmas ? "lt-xmas" : "lt-normal"}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');

        .lt-xmas, .lt-normal {
          position:fixed;
          inset:0;
          display:flex;
          align-items:center;
          justify-content:center;
          flex-direction:column;
          overflow:hidden;
          z-index:999;
          font-family:'Nunito',sans-serif;
        }

        /* NORMAL SPLASH */
        .lt-normal {
          background:linear-gradient(135deg,#4f46e5,#7c3aed,#6366f1);
          color:white;
        }

        /* CHRISTMAS THEME */
        .lt-xmas {
          background:linear-gradient(160deg,#fff8f0,#f8e5d8,#fcefe5);
          color:#751c27;
        }

        .lt-card {
          position:relative;
          width:84%;
          max-width:360px;
          padding:30px 22px;
          border-radius:34px;
          background:rgba(255,255,255,.42);
          border:1px solid rgba(255,255,255,.85);
          box-shadow:0 18px 50px rgba(113,43,38,.10);
          text-align:center;
          animation:cardIn .8s ease both;
          z-index:3;
        }

        @keyframes cardIn {
          from {opacity:0;transform:translateY(30px) scale(.94)}
          to {opacity:1;transform:translateY(0) scale(1)}
        }

        .lt-logo {
          width:78px;
          height:78px;
          margin:auto auto 12px;
          display:flex;
          align-items:center;
          justify-content:center;
          border-radius:24px;
          background:#8e202b;
          color:white;
          box-shadow:0 8px 20px #8e202b35;
          animation:logoPop .7s ease .2s both;
        }

        @keyframes logoPop {
          0% {transform:scale(.5);opacity:0}
          70% {transform:scale(1.12)}
          100% {transform:scale(1);opacity:1}
        }

        .lt-title {
          font-size:32px;
          font-weight:900;
          letter-spacing:-1.3px;
          color:#741c28;
          animation:fadeUp .7s ease .3s both;
        }

        .lt-tagline {
          font-size:13px;
          font-weight:700;
          color:#a16b65;
          margin-top:3px;
        }

        .lt-art {
          position:relative;
          height:205px;
          margin:12px 0 5px;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .lt-santa {
          font-size:115px;
          position:relative;
          z-index:2;
          animation:santaFloat 2.5s ease-in-out infinite;
          filter:drop-shadow(0 12px 8px #8b353326);
        }

        .lt-gift {
          position:absolute;
          font-size:65px;
          right:8%;
          bottom:5px;
          animation:giftFloat 2s ease-in-out infinite;
        }

        @keyframes santaFloat {
          0%,100% {transform:translateY(0) rotate(-3deg)}
          50% {transform:translateY(-12px) rotate(3deg)}
        }

        @keyframes giftFloat {
          0%,100% {transform:translateY(0) rotate(5deg)}
          50% {transform:translateY(-9px) rotate(-5deg)}
        }

        .lt-heading {
          font-size:29px;
          line-height:1.12;
          font-weight:900;
          letter-spacing:-.8px;
          margin-top:8px;
          animation:fadeUp .7s ease .5s both;
        }

        .lt-description {
          font-size:14px;
          font-weight:600;
          color:#95635c;
          margin-top:10px;
          line-height:1.6;
          animation:fadeUp .7s ease .7s both;
        }

        .lt-greeting {
          display:inline-block;
          background:#8e202b;
          color:#fff5e9;
          padding:11px 22px;
          border-radius:30px;
          font-size:13px;
          font-weight:900;
          margin-top:22px;
          box-shadow:0 7px 16px #8e202b30;
          animation:fadeUp .7s ease .9s both;
        }

        .lt-snow {
          position:absolute;
          top:-10px;
          border-radius:50%;
          background:white;
          box-shadow:0 0 5px #fff;
          animation:snowFall linear infinite;
          pointer-events:none;
          z-index:1;
        }

        @keyframes snowFall {
          from {transform:translate3d(0,-5vh,0)}
          to {transform:translate3d(35px,110vh,0)}
        }

        .lt-star {
          position:absolute;
          color:#c69b55;
          animation:twinkle 2s ease-in-out infinite;
          pointer-events:none;
        }

        @keyframes twinkle {
          0%,100% {opacity:.3;transform:scale(.7)}
          50% {opacity:1;transform:scale(1.2)}
        }

        .lt-sleigh {
          position:absolute;
          top:12%;
          left:-220px;
          font-size:55px;
          white-space:nowrap;
          animation:sleighFly 5s ease-in-out infinite;
          z-index:2;
        }

        @keyframes sleighFly {
          0% {left:-220px;transform:translateY(0)}
          50% {transform:translateY(-16px)}
          100% {left:110%;transform:translateY(0)}
        }

        .lt-hill {
          position:absolute;
          bottom:-60px;
          width:120%;
          height:150px;
          background:#fff;
          border-radius:50% 50% 0 0;
          box-shadow:0 -8px 30px #fff9;
          z-index:1;
        }

        .lt-loading {
          display:flex;
          justify-content:center;
          gap:6px;
          margin-top:22px;
        }

        .lt-loading span {
          width:7px;
          height:7px;
          border-radius:50%;
          background:#a72c36;
          animation:dotPulse 1s ease-in-out infinite;
        }

        .lt-loading span:nth-child(2) {animation-delay:.2s}
        .lt-loading span:nth-child(3) {animation-delay:.4s}

        @keyframes dotPulse {
          0%,100% {opacity:.3;transform:scale(.8)}
          50% {opacity:1;transform:scale(1.3)}
        }

        @keyframes fadeUp {
          from {opacity:0;transform:translateY(15px)}
          to {opacity:1;transform:translateY(0)}
        }

        @media(prefers-reduced-motion:reduce) {
          .lt-xmas *, .lt-normal * {
            animation:none!important;
          }
        }
      `}</style>

      {xmas ? (
        <>
          {/* Falling snow */}
          {snow.map((s,i) => (
            <span
              key={i}
              className="lt-snow"
              style={{
                left:`${s.left}%`,
                width:s.size,
                height:s.size,
                animationDelay:`${s.delay}s`,
                animationDuration:`${s.duration}s`
              }}
            />
          ))}

          {/* Decorative stars */}
          {["8%","88%","18%","76%","52%"].map((p,i) => (
            <span
              key={i}
              className="lt-star"
              style={{
                left:p,
                top:`${12+i*13}%`,
                fontSize:20+i%3*5,
                animationDelay:`${i*.4}s`
              }}
            >
              ✦
            </span>
          ))}

          {/* Flying Santa sleigh */}
          <div className="lt-sleigh">
            🛷 🎅 🦌
          </div>

          <div className="lt-card">

            {/* LectureTrack logo */}
            <div className="lt-logo">
              <GraduationCap size={47} strokeWidth={1.8}/>
            </div>

            <div className="lt-title">
              LectureTrack
            </div>

            <div className="lt-tagline">
              Track every hour. Teach with clarity.
            </div>

            {/* Christmas illustration */}
            <div className="lt-art">
              <div className="lt-santa">🎅</div>
              <div className="lt-gift">🎁</div>
            </div>

            <div className="lt-heading">
              Merry Christmas!
            </div>

            <div className="lt-description">
              Spreading joy, knowledge and happiness.
              <br/>
              May your days be filled with magic!
            </div>

            <div className="lt-greeting">
              ✨ Happy Holidays ✨
            </div>

            <div className="lt-loading">
              <span/>
              <span/>
              <span/>
            </div>

          </div>

          <div className="lt-hill"/>
        </>
      ) : (
        <>
          <div className="lt-logo">
            <GraduationCap size={52}/>
          </div>
          <div style={{fontSize:36,fontWeight:900}}>
            LectureTrack
          </div>
          <div style={{fontSize:15,opacity:.7}}>
            Track every hour. Teach with clarity.
          </div>
          <div className="lt-loading">
            <span style={{background:"white"}}/>
            <span style={{background:"white"}}/>
            <span style={{background:"white"}}/>
          </div>
        </>
      )}
    </div>
  );
}
