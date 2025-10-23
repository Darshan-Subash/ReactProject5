import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Control from './components/Control'
import './style.css'

function App() {
  const [time, settime] = useState(10000)
  const timeRef = useRef(null)

  const StartTimer = () => {
    timeRef.current = setInterval(() => {
      settime((prev) => prev + 1)
    }, 1000)
  }
  const StopTimer = () => {
    clearInterval (timeRef.current)
    timeRef.current = null
  }
  const ResetTimer = () => {
    StopTimer()
    settime(0)
    
  }
  const formatTime = (time) => {
    const min = Math.floor(time / 60);
    const sec = time % 60;
    const hour = Math.floor(min / 60);

    return `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }


  return (
    
      <div className="card">
        <h2>Stop Watch</h2>
        <h1 className='time'>{formatTime(time)} sec</h1>

        <Control StartTimer={StartTimer} StopTimer={StopTimer} ResetTimer={ResetTimer} />
        
    </div>
  )
}

export default App
