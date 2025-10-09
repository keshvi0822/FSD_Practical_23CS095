
import { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    // Validate inputs
    if (isNaN(num1) || isNaN(num2) || num1 === '' || num2 === '') {
      setError('Please enter valid numbers.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          num1: Number(num1),
          num2: Number(num2),
          operation,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setResult(data.result);
      } else {
        setError(data.error || 'Something went wrong.');
      }
    } catch (err) {
      setError('Could not connect to backend.');
    }
  };

  return (
    <div className="calculator-container">
      <h1>Kids Calculator</h1>
      <form onSubmit={handleSubmit} className="calculator-form">
        <input
          type="text"
          value={num1}
          onChange={e => setNum1(e.target.value)}
          placeholder="First number"
        />
        <select value={operation} onChange={e => setOperation(e.target.value)}>
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (-)</option>
          <option value="multiply">Multiply (×)</option>
          <option value="divide">Divide (÷)</option>
        </select>
        <input
          type="text"
          value={num2}
          onChange={e => setNum2(e.target.value)}
          placeholder="Second number"
        />
        <button type="submit">Calculate</button>
      </form>
      {result !== null && (
        <div className="result">Result: {result}</div>
      )}
      {error && (
        <div className="error">{error}</div>
      )}
    </div>
  );
}

export default App;
