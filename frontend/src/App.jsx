import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import FriendsPage from './pages/MatchWall';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#2d0a0e]">
        {/* Animated background orbs - Passion Red Theme */}
        <div className="bg-orb" style={{ width: 600, height: 600, top: '-15%', left: '-10%', background: '#ff0a54' }} />
        <div className="bg-orb" style={{ width: 500, height: 500, top: '40%', right: '-10%', background: '#c9184a' }} />
        <div className="bg-orb" style={{ width: 450, height: 450, bottom: '-10%', left: '25%', background: '#800e13' }} />

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/friends" element={<FriendsPage />} />
            </Routes>
          </AnimatePresence>
        </div>
      </div>
    </Router>
  );
}

export default App;
