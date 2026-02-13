import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
// Import the individual application modules. Each has been namespaced into its own folder
// and renamed so they don't conflict with each other.
import StoreApp from './store/StoreApp';
import GameApp from './game/GameApp';
import BankApp from './bank/BankApp';

/**
 * MainApp combines all sub‑applications into a single React Router structure.
 * A simple navigation bar uses hash routes to switch between modules. Each
 * imported sub‑application retains its own internal state and logic.
 */
const MainApp: React.FC = () => {
  return (
    <Router>
      <nav style={{ padding: '1rem', background: '#f9fafb', borderBottom: '1px solid #e2e8f0' }}>
        <a style={{ marginRight: '1rem' }} href="#/">Home</a>
        <a style={{ marginRight: '1rem' }} href="#/store">Winkel</a>
        <a style={{ marginRight: '1rem' }} href="#/game">Arcade</a>
        <a style={{ marginRight: '1rem' }} href="#/bank">Bank</a>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store/*" element={<StoreApp />} />
        <Route path="/game/*" element={<GameApp />} />
        <Route path="/bank/*" element={<BankApp />} />
      </Routes>
    </Router>
  );
};

export default MainApp;