import { useState } from 'react'
import './App.css'

function App() {
  // Counter state using useState hook
  const [count, setCount] = useState(0)
  
  // Name states using useState hooks
  const [firstName, setFirstName] = useState('')
  const [surname, setSurname] = useState('')

  // Counter functions
  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)
  const incrementByFive = () => setCount(count + 5)

  // Name input handlers
  const handleFirstNameChange = (e) => setFirstName(e.target.value)
  const handleSurnameChange = (e) => setSurname(e.target.value)

  return (
    <div className="app">
      <h1>Counter App with React Hooks</h1>
      
      {/* Counter Section */}
      <div className="counter-section">
        <h2>Counter: {count}</h2>
        <div className="button-group">
          <button onClick={increment} className="btn btn-primary">
            Increment
          </button>
          <button onClick={decrement} className="btn btn-secondary">
            Decrement
          </button>
          <button onClick={reset} className="btn btn-warning">
            Reset
          </button>
          <button onClick={incrementByFive} className="btn btn-success">
            Increment by 5
          </button>
        </div>
      </div>

      {/* Name Section */}
      <div className="name-section">
        <h2>Name Display</h2>
        <div className="input-group">
          <div className="input-field">
            <label htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={handleFirstNameChange}
              placeholder="Enter your first name"
            />
          </div>
          <div className="input-field">
            <label htmlFor="surname">Surname:</label>
            <input
              type="text"
              id="surname"
              value={surname}
              onChange={handleSurnameChange}
              placeholder="Enter your surname"
            />
          </div>
        </div>
        
        {/* Display Names */}
        <div className="name-display">
          <h3>Your Name:</h3>
          <p className="display-text">
            {firstName || surname ? `${firstName} ${surname}` : 'Please enter your name'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
