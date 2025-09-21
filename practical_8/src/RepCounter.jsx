import { useState, useEffect } from 'react'
import './RepCounter.css'

function RepCounter() {
  // Initialize count from localStorage or default to 0
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('gymRepCount')
    return savedCount ? parseInt(savedCount, 10) : 0
  })

  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('gymRepCount', count.toString())
  }, [count])

  const increment = () => setCount(prev => prev + 1)
  const decrement = () => setCount(prev => Math.max(0, prev - 1)) // Prevent negative counts
  const reset = () => setCount(0)

  return (
    <div className="rep-counter">
      <div className="header">
        <h1>Gym Rep Counter</h1>
        <p>Track your exercise repetitions</p>
      </div>
      
      <div className="counter-display">
        <span className="count-number">{count}</span>
        <span className="count-label">reps</span>
      </div>
      
      <div className="button-container">
        <button 
          className="counter-btn decrement-btn" 
          onClick={decrement}
          disabled={count === 0}
        >
          Remove
        </button>
        
        <button 
          className="counter-btn increment-btn" 
          onClick={increment}
        >
          Add
        </button>
      </div>
      
      <button 
        className="reset-btn" 
        onClick={reset}
        disabled={count === 0}
      >
        Reset
      </button>
      
      <div className="info">
        <p>Auto-saves your progress</p>
        <p>Works offline</p>
      </div>
    </div>
  )
}

export default RepCounter