import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import API_BASE_URL from '../config';

function ProfileForm({ onProfileAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    instagram: '',
  });
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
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

    if (!formData.name || !formData.gender || !formData.instagram) {
      setError('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('gender', formData.gender);
      data.append('instagram', formData.instagram);
      if (profilePic) {
        data.append('profilePic', profilePic);
      }

      const response = await axios.post(`${API_BASE_URL}/api/profiles`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (onProfileAdded) onProfileAdded(response.data);

      // Reset form
      setFormData({ name: '', gender: '', instagram: '' });
      setProfilePic(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="glass rounded-2xl p-6 sm:p-8 gradient-border">
        <h2 className="text-2xl font-bold text-center mb-6">
          <span className="gradient-text">Drop Your Profile</span> ✨
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Profile Picture Upload */}
          <div className="flex flex-col items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 rounded-full overflow-hidden cursor-pointer border-2 border-dashed border-white/20 hover:border-accent-pink/60 transition-colors flex items-center justify-center bg-dark-700"
            >
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <span className="text-3xl">📸</span>
                  <p className="text-xs text-white/40 mt-1">Add DP</p>
                </div>
              )}
            </motion.div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-1.5">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              maxLength={50}
              className="w-full px-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/30 transition-all"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Gender</label>
            <div className="flex gap-3">
              {['Boy', 'Girl'].map((g) => (
                <motion.button
                  key={g}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setFormData({ ...formData, gender: g });
                    setError('');
                  }}
                  className={`flex-1 py-3 rounded-xl font-medium text-sm transition-all border ${
                    formData.gender === g
                      ? g === 'Boy'
                        ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                        : 'bg-pink-500/20 border-pink-400/50 text-pink-300'
                      : 'bg-dark-700 border-white/10 text-white/50 hover:border-white/20'
                  }`}
                >
                  {g === 'Boy' ? '👦' : '👧'} {g}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Instagram */}
          <div>
            <label className="block text-sm font-medium text-white/60 mb-1.5">Instagram Username</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">@</span>
              <input
                type="text"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="your_username"
                maxLength={30}
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-dark-700 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent-pink/50 focus:ring-1 focus:ring-accent-pink/30 transition-all"
              />
            </div>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-400 text-sm text-center"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all ${
              isSubmitting
                ? 'bg-white/10 cursor-not-allowed'
                : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/25'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting...
              </span>
            ) : (
              '🚀 Join the Wall'
            )}
          </motion.button>

          {/* Success Message */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center text-green-400 text-sm font-medium"
              >
                ✅ Profile added successfully!
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
}

export default ProfileForm;
