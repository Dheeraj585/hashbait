import React, { useState } from 'react';

function App() {
  
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(0);

 
  const handleCalculation = (operation) => {
    const val1 = parseFloat(num1);
    const val2 = parseFloat(num2);

    if (isNaN(val1) || isNaN(val2)) {
      alert("Please enter both numbers");
      return;
    }

    if (operation === '+') setResult(val1 + val2);
    if (operation === '-') setResult(val1 - val2);
    if (operation === '*') setResult(val1 * val2);
    if (operation === '/') {
      setResult(val2 !== 0 ? val1 / val2 : "Error: Div by 0");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>My Calculator</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="number" 
          placeholder="Enter a  Number" 
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{ padding: '10px', marginRight: '10px' }}
        />
        <input 
          type="number" 
          placeholder="Enter a Number" 
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{ padding: '10px' }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <button onClick={() => handleCalculation('+')}>Add</button>
        <button onClick={() => handleCalculation('-')}>Subtract</button>
        <button onClick={() => handleCalculation('*')}>Multiply</button>
        <button onClick={() => handleCalculation('/')}>Divide</button>
      </div>

      <div style={{ marginTop: '30px', fontSize: '24px', fontWeight: 'bold' }}>
        Result: {result}
      </div>
    </div>
  );
}

export default App;