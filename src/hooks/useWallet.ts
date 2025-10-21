import { useState, useEffect } from 'react';
import type { PhantomProvider, SolflareProvider } from '../types/wallet';

export const useWallet = () => {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [provider, setProvider] = useState<PhantomProvider | SolflareProvider | null>(null);

  useEffect(() => {
    // Check if wallet is already connected
    const checkConnection = async () => {
      if (window.solana?.isPhantom) {
        try {
          const response = await window.solana.connect();
          setConnected(true);
          setPublicKey(response.publicKey.toString());
          setProvider(window.solana);
        } catch (error) {
          // Not connected
        }
      }
    };

    checkConnection();
  }, []);

  const connectWallet = async (walletType: 'phantom' | 'solflare' = 'phantom') => {
    try {
      let walletProvider: PhantomProvider | SolflareProvider | null = null;

      if (walletType === 'phantom' && window.solana?.isPhantom) {
        walletProvider = window.solana;
      } else if (walletType === 'solflare' && window.solflare?.isSolflare) {
        walletProvider = window.solflare;
      }

      if (!walletProvider) {
        const walletUrl = walletType === 'phantom' 
          ? 'https://phantom.app/' 
          : 'https://solflare.com/';
        window.open(walletUrl, '_blank');
        return;
      }

      const response = await walletProvider.connect();
      setConnected(true);
      setPublicKey(response.publicKey.toString());
      setProvider(walletProvider);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const disconnectWallet = async () => {
    if (provider) {
      try {
        await provider.disconnect();
        setConnected(false);
        setPublicKey(null);
        setProvider(null);
      } catch (error) {
        console.error('Failed to disconnect wallet:', error);
      }
    }
  };

  const getWalletStatus = () => {
    const hasPhantom = window.solana?.isPhantom;
    const hasSolflare = window.solflare?.isSolflare;
    
    return {
      hasPhantom,
      hasSolflare,
      hasAnyWallet: hasPhantom || hasSolflare
    };
  };

  return {
    connected,
    publicKey,
    connectWallet,
    disconnectWallet,
    getWalletStatus
  };
};
