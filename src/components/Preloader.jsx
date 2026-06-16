import React, { useState, useEffect } from 'react';

const Preloader = () => {
  const [stage, setStage] = useState('static'); 

  useEffect(() => {

    setTimeout(() => setStage('warp'), 1000);

    setTimeout(() => setStage('enter'), 4500);

  
  }, []);

  return (
    <div className={`fixed inset-0 z-[9999] bg-[#050b14] overflow-hidden flex items-center justify-center perspective-[1000px] transition-opacity duration-1000
      ${stage === 'enter' ? 'opacity-0 pointer-events-none' : 'opacity-100'}
    `}>
      
      <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-[4000ms] ease-in-out
         ${stage === 'warp' ? 'scale-[3]' : 'scale-100'}
         ${stage === 'enter' ? 'scale-[15]' : ''}
      `}>
 
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a2c4e] via-[#050b14] to-black opacity-80"></div>

         <div className="absolute inset-0 animate-[spin-slow_60s_linear_infinite]">

            <div className="absolute top-1/2 left-1/2 w-[150vw] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent -translate-x-1/2 -translate-y-1/2 rotate-45 scale-x-0 animate-[streak_3s_ease-in-out_infinite]"></div>
            <div className="absolute top-1/2 left-1/2 w-[150vw] h-[2px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-x-1/2 -translate-y-1/2 -rotate-12 scale-x-0 animate-[streak_4s_ease-in-out_infinite_1s]"></div>
            <div className="absolute top-1/2 left-1/2 w-[150vw] h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent -translate-x-1/2 -translate-y-1/2 rotate-90 scale-x-0 animate-[streak_3.5s_ease-in-out_infinite_0.5s]"></div>
         </div>


         <div className="absolute w-[60vw] h-[60vw] rounded-full border border-cyan-500/5 animate-[ping_4s_linear_infinite]"></div>
         <div className="absolute w-[40vw] h-[40vw] rounded-full border border-blue-500/10 animate-[ping_4s_linear_infinite_1s]"></div>

      </div>
      
      <div className={`relative z-20 text-center transition-all duration-[3000ms] ease-out transform
          ${stage === 'static' ? 'scale-90 opacity-0 translate-y-4' : ''}
          ${stage === 'warp' ? 'scale-100 opacity-100 translate-y-0' : ''}
          ${stage === 'enter' ? 'scale-[5] opacity-0 blur-md' : ''} 
      `}>
         
         <p className="text-xs md:text-sm text-cyan-400 font-mono tracking-[1em] mb-6 uppercase opacity-80 animate-pulse">
            Establishing Connection
         </p>

         <h1 className="text-4xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-100 to-slate-500 tracking-widest uppercase drop-shadow-[0_0_25px_rgba(6,182,212,0.3)]">
            DIKSHA<br/>
         </h1>

         <div className="h-[1px] w-0 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-8 animate-[expand-width_3s_ease-out_forwards_0.5s]"></div>
         
         <div className="text-[10px] text-slate-500 font-mono mt-4 tracking-widest opacity-60">
            LOADING EXPERIENCE...
         </div>
      </div>


      <div className={`absolute inset-0 bg-white pointer-events-none z-50 transition-opacity duration-[800ms] ease-out
          ${stage === 'enter' ? 'opacity-100' : 'opacity-0'}
      `}></div>

      <style>{`
        @keyframes streak {
           0% { transform: translate(-50%, -50%) rotate(var(--tw-rotate)) scaleX(0); opacity: 0; }
           50% { opacity: 0.5; }
           100% { transform: translate(-50%, -50%) rotate(var(--tw-rotate)) scaleX(1.5); opacity: 0; }
        }

        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(5deg); } /* Very subtle rotation */
        }

        @keyframes expand-width {
           0% { width: 0; opacity: 0; }
           100% { width: 50%; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Preloader;