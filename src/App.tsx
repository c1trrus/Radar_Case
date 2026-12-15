import React from 'react';
import { Counter } from './components/Counter';
import { Converter } from './components/Converter';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Кейс № 204: Основы React</h1>
        <p>Информационно-коммуникационные технологии</p>
      </header>

      <Counter />
      <Converter />
    </div>
  );
}

export default App;