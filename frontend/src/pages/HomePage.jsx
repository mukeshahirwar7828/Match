import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import API_BASE_URL from '../config';

// Floating Decoration (Hearts or Bubbles)
function FloatingDecorator({ type }) {
  const [style, setStyle] = useState({});
  
  useEffect(() => {
    const size = Math.random() * 30 + 10;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 10;
    const flyX = (Math.random() - 0.5) * 200; // variance in side-to-side movement
    const flyRotate = (Math.random() - 0.5) * 720;
    
    setStyle({
      left: `${Math.random() * 100}%`,
      width: type === 'bubble' ? `${size}px` : 'auto',
      height: type === 'bubble' ? `${size}px` : 'auto',
      fontSize: type === 'heart' ? `${size}px` : '0',
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      '--fly-x': `${flyX}px`,
      '--fly-rotate': `${flyRotate}deg`,
    });
  }, [type]);

  return (
    <div 
      className={`floating-element ${type === 'bubble' ? 'bubble' : ''}`} 
      style={style}
    >
      {type === 'heart' ? '❤️' : null}
    </div>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', instagram: '', snapchat: '' });
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image must be under 5 MB');
        return;
      }
      setProfilePic(file);
      setPreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) { setError('Name is required'); return; }
    if (!profilePic) { setError('Profile photo is required'); return; }
    if (!formData.instagram.trim()) { setError('Instagram is required'); return; }
    if (!formData.snapchat.trim()) { setError('Snapchat is required'); return; }

    setIsSubmitting(true);
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('instagram', formData.instagram);
      data.append('snapchat', formData.snapchat);
      data.append('profilePic', profilePic);

      await axios.post(`${API_BASE_URL}/api/profiles`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      navigate('/friends');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, scale: 0.9, rotateY: 90 },
    animate: { opacity: 1, scale: 1, rotateY: 0 },
    exit: { opacity: 0, scale: 1.1, filter: 'blur(10px)' },
  };
  const pageTransition = { type: 'spring', damping: 20, stiffness: 100 };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden bg-[#2d0a0e]">
      {/* Background Decorators */}
      {[...Array(12)].map((_, i) => <FloatingDecorator key={`heart-${i}`} type="heart" />)}
      {[...Array(8)].map((_, i) => <FloatingDecorator key={`bubble-${i}`} type="bubble" />)}
      
      {/* Passion Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#ff0a54]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#c9184a]/10 blur-[150px] rounded-full pointer-events-none" />

      <AnimatePresence mode="wait">
        {/* ─── LANDING ─── */}
        {!showForm && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="text-center z-10 max-w-lg"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                filter: ['drop-shadow(0 0 10px #ff0a54)', 'drop-shadow(0 0 30px #ff0a54)', 'drop-shadow(0 0 10px #ff0a54)']
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-9xl mb-10 flex justify-center drop-shadow-[0_0_15px_rgba(255,10,84,0.5)]"
            >
              ❤️
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-8xl sm:text-9xl font-black mb-6 tracking-tight leading-none"
            >
              <span className="gradient-text drop-shadow-2xl">ScanFriends</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-[#ffb3c1]/50 text-2xl font-semibold mb-14 italic tracking-wide"
            >
              "Where hearts find their circle"
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 0 50px rgba(255,10,84,0.6)',
                backgroundColor: '#ff0a54'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="px-20 py-6 rounded-full font-black text-3xl bg-gradient-to-r from-[#ff0a54] to-[#f41852] text-white shadow-3xl hover:shadow-[#ff0a54]/50 transition-all border-2 border-white/20 uppercase tracking-tighter"
            >
              💘 View Friends
            </motion.button>
          </motion.div>
        )}

        {/* ─── FORM ─── */}
        {showForm && (
          <motion.div
            key="form"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="z-10 w-full max-w-md perspective-[1000px]"
          >
            <div className="glass rounded-[50px] p-10 border-2 border-[#ff4d6d]/20 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
              <h2 className="text-5xl font-black text-center mb-2">
                <span className="gradient-text">Profile</span>
              </h2>
              <p className="text-center text-[#ffb3c1]/40 text-xs mb-10 font-black uppercase tracking-[0.4em]">Passion & Connection</p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Profile Picture */}
                <div className="flex flex-col items-center gap-5">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-40 h-40 rounded-full overflow-hidden cursor-pointer border-4 border-dashed border-[#ff0a54]/30 hover:border-[#ff0a54] transition-all flex items-center justify-center bg-black/40 group shadow-[inset_0_0_20px_rgba(255,10,84,0.2)]"
                  >
                    {preview ? (
                      <img src={preview} alt="Preview" className="w-full h-full object-cover p-1 rounded-full" />
                    ) : (
                      <div className="text-center px-4">
                        <motion.span
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-7xl block mb-2"
                        >
                          📸
                        </motion.span>
                        <p className="text-[10px] font-black text-[#ff0a54]/60 uppercase tracking-widest">Add Passion Photo</p>
                      </div>
                    )}
                  </motion.div>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-[#ff85a1] uppercase tracking-[0.3em] ml-4">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Who are you?"
                    className="w-full px-8 py-5 rounded-3xl bg-black/30 border-2 border-[#ff4d6d]/10 text-white placeholder-white/20 focus:outline-none focus:border-[#ff0a54] focus:ring-4 focus:ring-[#ff0a54]/20 transition-all font-black text-lg"
                  />
                </div>

                {/* Instagram */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-[#ff85a1] uppercase tracking-[0.3em] ml-4">Instagram</label>
                  <div className="relative">
                    <span className="absolute left-7 top-1/2 -translate-y-1/2 font-black text-[#ff0a54]/50 text-xl">@</span>
                    <input
                      type="text"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      placeholder="instagram_id"
                      className="w-full pl-14 pr-8 py-5 rounded-3xl bg-black/30 border-2 border-[#ff4d6d]/10 text-white placeholder-white/20 focus:outline-none focus:border-[#ff0a54] focus:ring-4 focus:ring-[#ff0a54]/20 transition-all font-black text-lg"
                    />
                  </div>
                </div>

                {/* Snapchat */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-[#ff85a1] uppercase tracking-[0.3em] ml-4">Snapchat</label>
                  <div className="relative">
                    <span className="absolute left-7 top-1/2 -translate-y-1/2 text-2xl">👻</span>
                    <input
                      type="text"
                      name="snapchat"
                      value={formData.snapchat}
                      onChange={handleChange}
                      placeholder="snapchat_id"
                      className="w-full pl-16 pr-8 py-5 rounded-3xl bg-black/30 border-2 border-[#ff4d6d]/10 text-white placeholder-white/20 focus:outline-none focus:border-[#fffc00]/50 transition-all font-black text-lg"
                    />
                  </div>
                </div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-[#ff0a54] text-sm text-center font-black drop-shadow-glow">
                      ⚠️ {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className={`w-full py-6 rounded-3xl font-black text-white text-2xl transition-all shadow-[0_10px_40px_rgba(255,10,84,0.4)] ${
                    isSubmitting
                      ? 'bg-white/10 text-white/20 border-white/5 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#ff0a54] to-[#c9184a] border-2 border-white/10 active:scale-95'
                  }`}
                >
                  {isSubmitting ? '❤️ Connecting...' : '🚀 JOIN THE MATCH'}
                </motion.button>

                <button 
                  type="button" 
                  onClick={() => setShowForm(false)} 
                  className="w-full text-center text-[10px] font-black text-[#ff4d6d]/40 hover:text-[#ff4d6d] transition-colors uppercase tracking-[0.3em] mt-4"
                >
                  ← Go Back
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default HomePage;
