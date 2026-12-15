import React from 'react';
import { useCounter } from '../hooks/useCounter';

export const Counter: React.FC = () => {
  const { count, inc, dec, rnd, reset } = useCounter();

  return (
    <div className="card">
      <h2>Счётчик</h2>
      <p className="counter-value">{count}</p>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={inc}>+1</button>
        <button className="btn btn-secondary" onClick={dec}>−1</button>
        <button className="btn btn-secondary" onClick={rnd}>Случайное</button>
        <button className="btn btn-ghost" onClick={reset}>Сброс</button>
      </div>
    </div>
  );
};