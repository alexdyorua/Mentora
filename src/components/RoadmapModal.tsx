import { X, CheckCircle, Circle, Clock } from 'lucide-react';

interface RoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoadmapModal = ({ isOpen, onClose }: RoadmapModalProps) => {
  if (!isOpen) return null;

  const roadmapItems = [
    { phase: "Phase 1", title: "MVP Launch", status: "completed", items: ["Landing page", "Wallet integration", "Mentor profiles"] },
    { phase: "Phase 2", title: "Smart Contracts", status: "in-progress", items: ["Escrow system", "Payment processing", "Dispute resolution"] },
    { phase: "Phase 3", title: "Platform Features", status: "planned", items: ["Video calls", "Scheduling system", "Review system"] },
    { phase: "Phase 4", title: "Advanced Features", status: "planned", items: ["DAO governance", "Token rewards", "NFT certificates"] }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 neon-border rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold gradient-text">Mentora Roadmap</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {roadmapItems.map((item, index) => (
            <div key={index} className="border border-gray-700 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                {getStatusIcon(item.status)}
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.phase}: {item.title}</h3>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    item.status === 'completed' ? 'bg-green-900/30 text-green-400' :
                    item.status === 'in-progress' ? 'bg-yellow-900/30 text-yellow-400' :
                    'bg-gray-800 text-gray-400'
                  }`}>
                    {item.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
              <ul className="space-y-1 ml-8">
                {item.items.map((feature, idx) => (
                  <li key={idx} className="text-gray-300 text-sm">• {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
          <p className="text-sm text-gray-300">
            <strong className="text-purple-400">Built for Solana Hackathon 2025 🚀</strong><br />
            This roadmap represents our vision for building the future of Web3 mentorship on Solana.
          </p>
        </div>
      </div>
    </div>
  );
};
