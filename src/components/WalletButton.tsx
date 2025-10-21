import { useState } from 'react';
import { Wallet, ChevronDown } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';

export const WalletButton = () => {
  const { connected, publicKey, connectWallet, disconnectWallet, getWalletStatus } = useWallet();
  const [showDropdown, setShowDropdown] = useState(false);
  const { hasPhantom, hasSolflare, hasAnyWallet } = getWalletStatus();

  const formatPublicKey = (key: string) => {
    return `${key.slice(0, 4)}...${key.slice(-4)}`;
  };

  if (connected && publicKey) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg font-medium hover-glow transition-all duration-300"
        >
          <Wallet size={20} />
          {formatPublicKey(publicKey)}
          <ChevronDown size={16} />
        </button>
        
        {showDropdown && (
          <div className="absolute top-full mt-2 right-0 bg-gray-900 border border-purple-500/30 rounded-lg p-2 min-w-[200px] z-50">
            <button
              onClick={disconnectWallet}
              className="w-full text-left px-4 py-2 hover:bg-gray-800 rounded transition-colors"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    );
  }

  if (!hasAnyWallet) {
    return (
      <button
        onClick={() => window.open('https://phantom.app/', '_blank')}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg font-medium hover-glow transition-all duration-300"
      >
        <Wallet size={20} />
        Install Wallet
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg font-medium hover-glow transition-all duration-300"
      >
        <Wallet size={20} />
        Connect Wallet
        <ChevronDown size={16} />
      </button>
      
      {showDropdown && (
        <div className="absolute top-full mt-2 right-0 bg-gray-900 border border-purple-500/30 rounded-lg p-2 min-w-[200px] z-50">
          {hasPhantom && (
            <button
              onClick={() => {
                connectWallet('phantom');
                setShowDropdown(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-800 rounded transition-colors flex items-center gap-2"
            >
              <img src="https://phantom.app/img/phantom-logo.png" alt="Phantom" className="w-5 h-5" />
              Phantom
            </button>
          )}
          {hasSolflare && (
            <button
              onClick={() => {
                connectWallet('solflare');
                setShowDropdown(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-800 rounded transition-colors flex items-center gap-2"
            >
              <img src="https://solflare.com/assets/solflare-logo.svg" alt="Solflare" className="w-5 h-5" />
              Solflare
            </button>
          )}
        </div>
      )}
    </div>
  );
};
