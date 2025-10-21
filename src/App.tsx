import { useState } from 'react';
import { Wallet, Users, Shield, ArrowRight, Star, Zap, Lock } from 'lucide-react';
import { WalletButton } from './components/WalletButton';
import { MentorCard } from './components/MentorCard';
import { BookingModal } from './components/BookingModal';
import { RoadmapModal } from './components/RoadmapModal';
import { mentors } from './data/mentors';
import type { Mentor } from './data/mentors';

function App() {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showRoadmapModal, setShowRoadmapModal] = useState(false);

  const handleBookSession = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowBookingModal(true);
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setSelectedMentor(null);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold gradient-text">Mentora</span>
            </div>
            <WalletButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="gradient-text">Mentora</span>
            <br />
            <span className="text-white">Find your Web3 mentor on Solana</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            A decentralized mentorship platform with safe escrow payments in SOL. 
            Connect with industry experts and accelerate your Web3 journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WalletButton />
            <button
              onClick={() => setShowRoadmapModal(true)}
              className="flex items-center gap-2 px-6 py-3 border border-purple-500/50 rounded-lg font-medium hover:bg-purple-500/10 transition-all duration-300"
            >
              Roadmap
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent pointer-events-none" />
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">1. Connect Your Wallet</h3>
              <p className="text-gray-400">Connect your Phantom or Solflare wallet to get started on the Solana blockchain.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">2. Choose a Mentor</h3>
              <p className="text-gray-400">Browse verified mentors across blockchain development, design, and growth.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">3. Book a Session</h3>
              <p className="text-gray-400">Pay in SOL with smart contract escrow protection (coming soon).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 gradient-text">Featured Mentors</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Learn from industry experts who have built successful Web3 projects and scaled companies in the Solana ecosystem.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {mentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                onBookSession={handleBookSession}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Why Choose Mentora?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 neon-border rounded-xl p-6">
              <Zap className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-white">Lightning Fast</h3>
              <p className="text-gray-400">Built on Solana for instant transactions and low fees. No waiting for confirmations.</p>
            </div>
            <div className="bg-gray-900/50 neon-border rounded-xl p-6">
              <Lock className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-white">Secure Escrow</h3>
              <p className="text-gray-400">Smart contract escrow ensures safe payments. Funds released only after session completion.</p>
            </div>
            <div className="bg-gray-900/50 neon-border rounded-xl p-6">
              <Star className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-white">Verified Mentors</h3>
              <p className="text-gray-400">All mentors are verified professionals with proven track records in Web3.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            Built for Solana Hackathon 2025 🚀 by <span className="text-purple-400 font-medium">AImpact</span>
          </p>
          <div className="mt-4 flex justify-center gap-6 text-sm text-gray-500">
            <span>Powered by Solana</span>
            <span>•</span>
            <span>Secure Escrow</span>
            <span>•</span>
            <span>Decentralized</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BookingModal
        mentor={selectedMentor}
        isOpen={showBookingModal}
        onClose={closeBookingModal}
      />
      <RoadmapModal
        isOpen={showRoadmapModal}
        onClose={() => setShowRoadmapModal(false)}
      />
    </div>
  );
}

export default App;
