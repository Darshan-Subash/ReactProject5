import React from 'react'
import '../style.css'

function Control({ StartTimer, StopTimer, ResetTimer,  }) {
  return (
    <div className='control'>
        <button onClick={StartTimer} >Start</button>
        <button onClick={StopTimer} >Stop</button>
        <button onClick={ResetTimer}>Reset</button>
    </div>
  )
}

export default Control