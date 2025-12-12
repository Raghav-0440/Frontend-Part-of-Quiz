import Quiz from './components/Quiz';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,#cfe9ff_0%,#cfe9ff_28%,transparent_38%),radial-gradient(circle_at_80%_15%,#a7e5ff_0%,#a7e5ff_26%,transparent_38%),linear-gradient(135deg,#97c9e5_0%,#6bc0df_35%,#83c8e8_70%,#9fd8f2_100%)] text-primary">
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10 md:px-10">
        {/* frosted background */}
        <div
          aria-hidden
          className="absolute inset-2 rounded-[46px] bg-white/55 shadow-[0_20px_70px_rgba(13,70,108,0.12)] backdrop-blur-md"
        />
        {/* MAIN CARD WRAPPER: anchor decorative elements here */}
        <div className="relative w-full rounded-[36px] border border-white/60 bg-background px-3 py-6 shadow-card md:px-10 md:py-10 overflow-visible">
          <Quiz />

{/* Decorative paw + speech bubble */}
<div aria-hidden="true" className="pointer-events-none select-none">
  {/* speech bubble: "Best of Luck!" - positioned half outside card */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 8 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.45, ease: 'easeOut', delay: 0.18 }}
    className="absolute z-20"
    style={{ 
      left: '-120px',
      bottom: '100px',
      transformOrigin: 'left bottom' 
    }}
  >
    <img
      src="/assets/bubble.svg"
      alt=""
      aria-hidden="true"
      className="w-36 sm:w-44 md:w-52 pointer-events-none select-none"
    />
  </motion.div>

  {/* paw: positioned closer to options */}
  <div
    className="absolute z-30 pointer-events-none select-none"
    style={{ 
      left: '45px',
      bottom: '0px',
    }}
  >
    <img
      src="https://media.tenor.com/KvnxXcWCiNsAAAAj/cat-paw-paw.gif"
      alt=""
      aria-hidden="true"
      className="w-16 sm:w-20 md:w-24 pointer-events-none select-none"
    />
  </div>
</div>

        </div>
        </div>
      </div>
    
  );
  
}

export default App;
