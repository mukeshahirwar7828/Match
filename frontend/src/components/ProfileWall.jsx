import { motion, AnimatePresence } from 'framer-motion';
import ProfileCard from './ProfileCard';

function ProfileWall({ profiles }) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      {profiles.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <span className="text-6xl mb-4 block">🫥</span>
          <h3 className="text-xl font-semibold text-white/40 mb-2">No profiles yet</h3>
          <p className="text-white/25 text-sm">Be the first to join the wall!</p>
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/20" />
            <p className="text-white/40 text-sm font-medium">
              {profiles.length} {profiles.length === 1 ? 'profile' : 'profiles'} on the wall
            </p>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/20" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {profiles.map((profile, index) => (
                <ProfileCard key={profile._id} profile={profile} index={index} />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}

export default ProfileWall;
