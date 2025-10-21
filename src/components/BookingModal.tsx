import { X, Calendar, Clock, DollarSign } from 'lucide-react';
import type { Mentor } from '../data/mentors';

interface BookingModalProps {
  mentor: Mentor | null;
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal = ({ mentor, isOpen, onClose }: BookingModalProps) => {
  if (!isOpen || !mentor) return null;

  const handleBooking = () => {
    alert(`🚀 Booking confirmed with ${mentor.name}!\n\nThis is a demo - in the full version, payment would be processed through Solana smart contracts with escrow protection.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 neon-border rounded-xl p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Book Session</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <img
            src={mentor.avatar}
            alt={mentor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-purple-500/30"
          />
          <div>
            <h3 className="text-lg font-semibold text-white">{mentor.name}</h3>
            <p className="text-purple-400">{mentor.specialty}</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-3 text-gray-300">
            <Clock className="w-5 h-5 text-purple-400" />
            <span>60 minutes session</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Calendar className="w-5 h-5 text-purple-400" />
            <span>Available slots: Today, Tomorrow</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <DollarSign className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold">{mentor.pricePerSession} SOL</span>
          </div>
        </div>

        <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-300">
            <strong className="text-purple-400">Demo Mode:</strong> This booking will be simulated. 
            In the full version, payment will be secured through Solana smart contracts with escrow protection.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleBooking}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg font-medium hover-glow transition-all duration-300"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};
