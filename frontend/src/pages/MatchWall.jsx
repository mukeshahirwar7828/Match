import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { io } from 'socket.io-client';
import ProfileCard from '../components/ProfileCard';
import API_BASE_URL from '../config';

function FloatingDecorator({ type }) {
  const [style, setStyle] = useState({});
  useEffect(() => {
    const size = Math.random() * 25 + 10;
    const duration = Math.random() * 10 + 8;
    const delay = Math.random() * 10;
    const flyX = (Math.random() - 0.5) * 200;
    setStyle({
      left: `${Math.random() * 100}%`,
      width: type === 'bubble' ? `${size}px` : 'auto',
      height: type === 'bubble' ? `${size}px` : 'auto',
      fontSize: type === 'heart' ? `${size}px` : '0',
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      '--fly-x': `${flyX}px`,
      '--fly-rotate': '360deg',
    });
  }, [type]);

  return <div className={`floating-element ${type === 'bubble' ? 'bubble' : ''} text-[#ff0a54]/20`} style={style}>{type === 'heart' ? '❤️' : null}</div>;
}

function FriendsPage() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/profiles`);
        setProfiles(res.data);
      } catch (err) {
        console.error('Failed to fetch profiles:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  useEffect(() => {
    const socket = io(API_BASE_URL);
    socket.on('newProfile', (profile) => {
      setProfiles((prev) => {
        if (prev.some((p) => p._id === profile._id)) return prev;
        return [profile, ...prev];
      });
    });
    return () => socket.disconnect();
  }, []);

  return (
    <div className="min-h-screen px-4 py-16 sm:py-24 bg-[#2d0a0e] relative overflow-hidden">
      {/* Background Decorators */}
      {[...Array(10)].map((_, i) => <FloatingDecorator key={`h-${i}`} type="heart" />)}
      {[...Array(10)].map((_, i) => <FloatingDecorator key={`b-${i}`} type="bubble" />)}

      <div className="bg-orb" style={{ width: 600, height: 600, top: '-10%', right: '-5%', background: '#ff0a54', opacity: 0.15 }} />
      <div className="bg-orb" style={{ width: 500, height: 500, bottom: '-5%', left: '-5%', background: '#800e13', opacity: 0.1 }} />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: 'spring' }}
        className="text-center mb-20 relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mb-6 inline-block px-6 py-2 rounded-full bg-[#ff0a54]/10 border-2 border-[#ff0a54]/30 backdrop-blur-md"
        >
          <span className="text-xs font-black text-[#ff85a1] uppercase tracking-[0.5em]">The Match Wall</span>
        </motion.div>
        
        <motion.h1 className="text-7xl sm:text-8xl font-black mb-6 tracking-tighter drop-shadow-2xl">
          <span className="gradient-text">ScanFriends</span>
        </motion.h1>
        
        <p className="text-[#ffb3c1]/40 text-2xl font-black italic tracking-wider mb-12">
          Connections that ignite 🔥
        </p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(255,10,84,0.4)', x: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-3 px-10 py-5 rounded-[30px] font-black text-xl bg-gradient-to-r from-[#ff0a54] to-[#c9184a] text-white shadow-2xl border-2 border-white/10"
        >
          ➕ FIND A MATCH
        </motion.button>
      </motion.header>

      {/* Profile count */}
      {!loading && profiles.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-6 mb-16 relative z-10">
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-[#ff0a54]/50" />
          <p className="text-[#ff85a1] text-xs font-black uppercase tracking-[0.4em]">
            {profiles.length} Souls Burning
          </p>
          <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#ff0a54]/50" />
        </motion.div>
      )}

      {/* Profiles Grid */}
      <section className="max-w-7xl mx-auto relative z-10">
        {loading ? (
          <div className="flex justify-center py-24">
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-16 h-16 rounded-full border-b-4 border-[#ff0a54]"
            />
          </div>
        ) : profiles.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-24 glass rounded-[60px] p-16 max-w-2xl mx-auto border-2 border-[#ff0a54]/10">
            <span className="text-9xl mb-10 block">🔥</span>
            <h3 className="text-4xl font-black text-white/40 mb-4 tracking-tighter italic">The fire hasn't started...</h3>
            <p className="text-white/20 text-lg mb-12 font-black uppercase tracking-widest">Strike the match now</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="px-14 py-6 rounded-[30px] font-black text-2xl bg-[#ff0a54] text-white shadow-[0_0_40px_rgba(255,10,84,0.3)]"
            >
              🚀 JOIN THE CIRCLE
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10"
          >
            {profiles.map((profile, index) => (
              <ProfileCard key={profile._id} profile={profile} index={index} />
            ))}
          </motion.div>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center mt-32 pb-16 relative z-10 border-t border-white/5 pt-10">
        <p className="text-[#ff0a54]/50 text-sm font-black tracking-[0.8em] uppercase">ScanFriends Passion Wall</p>
      </footer>
    </div>
  );
}

export default FriendsPage;
