import React from 'react';
import Countdown from './components/Countdown';

function App() {
  // Target date: September 29, 2025, 9:00 AM Mexico City Time (UTC-6)
  const targetDate = '2025-09-29T09:00:00-06:00';

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-start py-20 px-4">
      {/* Spacers to create a scrollable area to demonstrate the effect */}
      <div className="h-[50vh]"></div>
      <div className="w-full max-w-4xl mx-auto">
        <Countdown targetDate={targetDate} />
      </div>
      <div className="h-[100vh]"></div>
    </div>
  );
}

export default App;
