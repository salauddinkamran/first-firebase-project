import React, { useState } from 'react';

const Home = () => {
  const [count, setCount] = useState(0)
  return (
    <div className='text-center'>
      <h1 className='text-5xl font-bold text-center'>This is Home Page</h1>
      <h1 className='text-center text-3xl my-5'>Counting Number is = { count}</h1>
      <button onClick={() => setCount((count) => count + 1)} className='btn btn-accent text-white text-center'>Click</button>
      <button onClick={() => setCount(0)} className='btn btn-error text-white'>Reset</button>
    </div>
  );
};

export default Home;