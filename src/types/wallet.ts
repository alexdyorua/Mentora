export interface WalletAdapter {
  name: string;
  icon: string;
  url: string;
  readyState: 'Installed' | 'NotDetected' | 'Loadable' | 'Unsupported';
}

export interface PhantomProvider {
  isPhantom?: boolean;
  connect(): Promise<{ publicKey: { toString(): string } }>;
  disconnect(): Promise<void>;
  on(event: string, callback: Function): void;
  removeListener(event: string, callback: Function): void;
}

export interface SolflareProvider {
  isSolflare?: boolean;
  connect(): Promise<{ publicKey: { toString(): string } }>;
  disconnect(): Promise<void>;
  on(event: string, callback: Function): void;
  removeListener(event: string, callback: Function): void;
}

declare global {
  interface Window {
    solana?: PhantomProvider;
    solflare?: SolflareProvider;
  }
}
