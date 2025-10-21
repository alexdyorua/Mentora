import { Star, Calendar } from 'lucide-react';
import type { Mentor } from '../data/mentors';

interface MentorCardProps {
  mentor: Mentor;
  onBookSession: (mentor: Mentor) => void;
}

export const MentorCard = ({ mentor, onBookSession }: MentorCardProps) => {
  return (
    <div className="bg-gray-900/50 neon-border rounded-xl p-6 hover-glow transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={mentor.avatar}
          alt={mentor.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/30"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-1">{mentor.name}</h3>
          <p className="text-purple-400 font-medium mb-2">{mentor.specialty}</p>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-gray-300">{mentor.rating}</span>
            </div>
            <span className="text-gray-500">•</span>
            <span className="text-sm text-gray-400">{mentor.experience}</span>
          </div>
        </div>
      </div>
      
      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{mentor.bio}</p>
      
      <div className="flex items-center justify-between">
        <div className="text-green-400 font-semibold">
          {mentor.pricePerSession} SOL
          <span className="text-gray-500 text-sm ml-1">/ session</span>
        </div>
        <button
          onClick={() => onBookSession(mentor)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg font-medium hover-glow transition-all duration-300 text-sm"
        >
          <Calendar size={16} />
          Book Session
        </button>
      </div>
    </div>
  );
};
