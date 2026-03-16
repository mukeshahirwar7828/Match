import { motion } from 'framer-motion';
import API_BASE_URL from '../config';

function ProfileCard({ profile, index }) {
  const { name, instagram, snapchat, profilePic } = profile;

  const profilePicUrl = profilePic
    ? `${API_BASE_URL}/uploads/${profilePic}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff0a54&color=fff&size=200&font-size=0.4&bold=true`;

  const instagramUrl = `https://instagram.com/${instagram}`;
  const snapchatUrl = `https://snapchat.com/add/${snapchat}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.5, rotateY: 45 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.6, delay: index * 0.08, type: 'spring' }}
      whileHover={{ y: -15, scale: 1.08, rotateZ: 1 }}
      className="group"
    >
      <div className="glass rounded-[40px] overflow-hidden gradient-border hover:shadow-[0_20px_60px_rgba(255,10,84,0.3)] transition-all duration-500 bg-black/40 backdrop-blur-3xl">
        {/* Passion top accent */}
        <div className="h-2 bg-gradient-to-r from-[#ff0a54] via-[#ff85a1] to-[#c9184a]" />

        <div className="p-8 flex flex-col items-center text-center">
          {/* Profile Picture */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: 5 }}
            className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-[#ff0a54]/30 shadow-2xl mb-6 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#ff0a54]/20 to-transparent pointer-events-none" />
            <img
              src={profilePicUrl}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff0a54&color=fff&size=200`;
              }}
            />
          </motion.div>

          {/* Name */}
          <h3 className="text-2xl font-black text-white truncate w-full mb-5 tracking-tight drop-shadow-[0_2px_10px_rgba(255,10,84,0.5)]">
            {name}
          </h3>

          <div className="space-y-3 w-full">
            {/* Instagram */}
            <motion.a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, x: 5 }}
              className="flex items-center justify-center gap-3 py-3 px-6 rounded-2xl bg-white/5 border border-white/10 text-sm font-black text-[#ff85a1] hover:bg-[#ff0a54] hover:text-white transition-all shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              @{instagram}
            </motion.a>

            {/* Snapchat */}
            <motion.a
              href={snapchatUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, x: 5 }}
              className="flex items-center justify-center gap-3 py-3 px-6 rounded-2xl bg-white/5 border border-white/10 text-sm font-black text-white/50 hover:bg-[#fffc00] hover:text-black hover:border-transparent transition-all shadow-lg"
            >
              <span className="text-xl">👻</span>
              @{snapchat}
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProfileCard;
