
import React from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';

import { Airdrop } from "./Airdrop";
import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';
const rpcUrl = import.meta.env.VITE_SOLANA_RPC_URL;
function App() {
  return (
    <div>
      <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
        <WalletProvider wallets={[]} autoConnect>
          <WalletModalProvider>
            
                      <div style={{
        position: "absolute",
        top: "1rem",
        right: "1rem",
        display: "flex",
        gap: "0.5rem"
      }}>
        <WalletMultiButton />
        <WalletDisconnectButton />
      </div>

          
            <div >
              <div >
                <h1 >Solana Devnet Faucet</h1>
                <p >Request free SOL by entering an amount below.</p>
                <Airdrop />
              </div>
            </div>

          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </div>
  );
}

export default App;
