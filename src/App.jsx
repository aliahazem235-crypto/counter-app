import { useState } from 'react';

export default function CounterApp() {

  const [count, setCount] = useState(0);


  const handleIncrement = () => setCount((prevCount) => prevCount + 1);
  const handleDecrement = () => setCount((prevCount) => prevCount - 1);
  const handleReset = () => setCount(0);

  return (
    <div style={{ margin: 'auto' , }}>
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Counter App</h1>
      
     
      <h2>{count}</h2>

     
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
    </div>
  );
}
