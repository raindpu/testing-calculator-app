import React, { useState } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        width: '320px',
        background: '#222',
        borderRadius: '20px',
        padding: '20px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          background: '#1a1a1a',
          padding: '30px 20px',
          borderRadius: '10px',
          marginBottom: '20px',
          textAlign: 'right',
          fontSize: '48px',
          color: '#fff',
          fontWeight: '300',
          wordWrap: 'break-word',
          minHeight: '70px'
        }}>
          {display}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          <button onClick={clear} style={getButtonStyle('#a5a5a5', '#8f8f8f')}>AC</button>
          <button onClick={toggleSign} style={getButtonStyle('#a5a5a5', '#8f8f8f')}>+/-</button>
          <button onClick={inputPercent} style={getButtonStyle('#a5a5a5', '#8f8f8f')}>%</button>
          <button onClick={() => performOperation('/')} style={getButtonStyle('#ff9500', '#e68600')}>÷</button>

          <button onClick={() => inputDigit(7)} style={getButtonStyle('#505050', '#3a3a3a')}>7</button>
          <button onClick={() => inputDigit(8)} style={getButtonStyle('#505050', '#3a3a3a')}>8</button>
          <button onClick={() => inputDigit(9)} style={getButtonStyle('#505050', '#3a3a3a')}>9</button>
          <button onClick={() => performOperation('*')} style={getButtonStyle('#ff9500', '#e68600')}>×</button>

          <button onClick={() => inputDigit(4)} style={getButtonStyle('#505050', '#3a3a3a')}>4</button>
          <button onClick={() => inputDigit(5)} style={getButtonStyle('#505050', '#3a3a3a')}>5</button>
          <button onClick={() => inputDigit(6)} style={getButtonStyle('#505050', '#3a3a3a')}>6</button>
          <button onClick={() => performOperation('-')} style={getButtonStyle('#ff9500', '#e68600')}>-</button>

          <button onClick={() => inputDigit(1)} style={getButtonStyle('#505050', '#3a3a3a')}>1</button>
          <button onClick={() => inputDigit(2)} style={getButtonStyle('#505050', '#3a3a3a')}>2</button>
          <button onClick={() => inputDigit(3)} style={getButtonStyle('#505050', '#3a3a3a')}>3</button>
          <button onClick={() => performOperation('+')} style={getButtonStyle('#ff9500', '#e68600')}>+</button>

          <button onClick={() => inputDigit(0)} style={{...getButtonStyle('#505050', '#3a3a3a'), gridColumn: 'span 2'}}>0</button>
          <button onClick={inputDecimal} style={getButtonStyle('#505050', '#3a3a3a')}>.</button>
          <button onClick={handleEquals} style={getButtonStyle('#ff9500', '#e68600')}>=</button>
        </div>
      </div>
    </div>
  );
}

function getButtonStyle(bgColor, hoverColor) {
  return {
    background: bgColor,
    border: 'none',
    color: '#fff',
    fontSize: '24px',
    padding: '20px',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontWeight: '400',
    outline: 'none'
  };
}

export default App;